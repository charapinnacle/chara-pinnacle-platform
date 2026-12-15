-- Complaints (Complaints and Dispute Process). A signed-in user complains about anything that happened on the platform,
-- not only about one item: a report of target_type complaint (20270401100000), worked in the Trust & Safety queue, closed
-- with a note and followed on My reports like every report, and kept, erased and removed with the reports. A complaint
-- adds the date it happened, the outcome the complainant asks for, an optional reference and up to three files.
-- A file follows the path of candidate documents (20261012100000): submit_complaint writes the report and one pending row
-- per file, the web tier signs an upload URL for each name with the complainant's own session, and the storage insert
-- policy accepts an object only at the name of a pending row of the caller's own complaint. scan-document checks it
-- (complaint_file_set_scan_status); Trust & Safety and the Platform Administrator open a file once it is scanned skipped
-- or clean, through complaint_file_access_grant (audited complaint_file.opened) and a 60-second link that document-url
-- signs, as staff open licence evidence: no storage policy gives staff a path to an object (FR-F3 AC5). A row deleted
-- with its report (the retention of closed reports) queues its object for account-ops.

-- Columns ------------------------------------------------------------------------------------------------------------------

alter table public.reports
  add column incident_on date,
  add column requested_outcome text
    check (requested_outcome = btrim(requested_outcome, E' \t\r\n') and char_length(requested_outcome) between 5 and 1000),
  add column related_reference text
    check (related_reference = btrim(related_reference, E' \t\r\n') and char_length(related_reference) between 1 and 300),
  add constraint reports_complaint_check check (
    case when target_type = 'complaint' then requested_outcome is not null
      else incident_on is null and requested_outcome is null and related_reference is null end
  );

comment on column public.reports.incident_on is 'The day a complaint says it happened, if the complainant gave one.';
comment on column public.reports.requested_outcome is 'What a complaint asks for. Required on a complaint, absent on every other report.';
comment on column public.reports.related_reference is 'An optional reference of a complaint (an invoice, a vacancy, a link), shown to staff as text.';

-- reports_target_check of 20270213100100 with the complaint: about nothing on the platform, by a signed-in user.
alter table public.reports drop constraint reports_target_check;
alter table public.reports add constraint reports_target_check check (
  (target_type in ('requirement', 'partner_response', 'candidate_submission', 'message', 'contact_request')
    or (requirement_id is null and partner_response_id is null and candidate_submission_id is null and message_id is null
      and contact_request_id is null))
  and case target_type
    when 'job' then job_id is not null and organization_id is null and application_id is null and content_path is null
    when 'company' then organization_id is not null and application_id is null and content_path is null
    when 'profile' then application_id is not null and job_id is null and organization_id is null and content_path is null
      and reporter_user_id is not null
    when 'content' then content_path is not null and job_id is null and organization_id is null and application_id is null
    when 'partner_profile' then organization_id is not null and job_id is null and application_id is null and content_path is null
    when 'complaint' then job_id is null and organization_id is null and application_id is null and content_path is null
      and reporter_user_id is not null
    else job_id is null and organization_id is null and application_id is null and content_path is null
      and reporter_user_id is not null
      and (requirement_id is not null)::integer + (partner_response_id is not null)::integer
        + (candidate_submission_id is not null)::integer + (message_id is not null)::integer
        + (contact_request_id is not null)::integer = 1
      and case target_type
        when 'requirement' then requirement_id is not null
        when 'partner_response' then partner_response_id is not null
        when 'candidate_submission' then candidate_submission_id is not null
        when 'message' then message_id is not null
        else contact_request_id is not null
      end
  end
);

-- private.report_target_label of 20270213100100 with the complaint.
create or replace function private.report_target_label(p_type public.report_target_type, p_job_title text, p_org_name text, p_path text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case p_type
    when 'job' then p_job_title
    when 'company' then p_org_name
    when 'partner_profile' then p_org_name
    when 'content' then p_path
    when 'requirement' then coalesce(p_job_title, 'Job order')
    when 'partner_response' then coalesce(p_org_name, 'Partner response')
    when 'candidate_submission' then coalesce(p_org_name, 'Candidate submission')
    when 'message' then 'Message'
    when 'contact_request' then coalesce(p_org_name, 'Contact request')
    when 'complaint' then 'Complaint'
    else 'Candidate profile'
  end
$$;

-- The files ----------------------------------------------------------------------------------------------------------------

-- storage_path is {complainant}/{id}/{file_name}, the shape scan-document reads for candidate documents.
create table public.complaint_files (
  id uuid primary key,
  report_id bigint not null references public.reports (id) on delete cascade,
  storage_path text not null unique,
  file_name text not null check (file_name ~ '^[A-Za-z0-9._-]{1,100}$' and file_name !~ '^\.+$'),
  mime text not null check (mime in ('application/pdf', 'image/jpeg', 'image/png')),
  size_bytes bigint not null check (size_bytes between 1 and 15728640),
  scan_status text not null default 'pending' check (scan_status in ('pending', 'skipped', 'clean', 'rejected')),
  created_at timestamptz not null default now()
);

comment on table public.complaint_files is
  'The files of a complaint (a report of target_type complaint). Written by submit_complaint and complaint_file_set_scan_status only; the complainant reads its own rows so that the storage insert policy can find them.';

create index complaint_files_report_idx on public.complaint_files (report_id);

-- Whether the report p_report is the caller's: what the select policy below needs, as the reports table has no grant.
create function private.is_own_report(p_report bigint) returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.reports r where r.id = p_report and r.reporter_user_id = (select auth.uid()))
$$;

revoke all on function private.is_own_report(bigint) from public, anon, authenticated, service_role;
grant execute on function private.is_own_report(bigint) to authenticated;

alter table public.complaint_files enable row level security;
alter table public.complaint_files force row level security;
revoke all on table public.complaint_files from public, anon, authenticated, service_role;
grant select (id, report_id, storage_path, scan_status) on public.complaint_files to authenticated;

create policy complaint_files_select_own on public.complaint_files
  for select to authenticated
  using (private.is_own_report(report_id));

-- Storage ------------------------------------------------------------------------------------------------------------------

-- The private bucket (mirrored in supabase/config.toml).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('complaint-files', 'complaint-files', false, 15728640, array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

-- Metadata first, as for candidate documents: an object only at the name of a pending row of the caller's complaint.
create policy complaint_files_owner_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'complaint-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (select 1 from public.complaint_files f where f.storage_path = objects.name and f.scan_status = 'pending')
  );

create policy complaint_files_owner_select on storage.objects
  for select to authenticated
  using (bucket_id = 'complaint-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Every new file is announced to scan-document, as for the other buckets.
create trigger complaint_files_scan
  after insert on storage.objects
  for each row when (new.bucket_id = 'complaint-files')
  execute function private.scan_document_webhook();

-- A row that goes (with its report) queues the removal of its object for account-ops, which removes it through the
-- Storage API from the complainant's folder. An erasure queues nothing: account-ops empties the whole folder itself, and a
-- job would write the erased account id back into the audit log.
create function private.complaint_files_removed() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if split_part(old.storage_path, '/', 1) is distinct from nullif(current_setting('chara.erasure_user', true), '')
     and exists (select 1 from storage.objects o where o.bucket_id = 'complaint-files' and o.name = old.storage_path) then
    perform pgmq.send('account_ops', jsonb_build_object(
      'action', 'delete_object', 'user_id', split_part(old.storage_path, '/', 1), 'bucket_id', 'complaint-files',
      'path', old.storage_path
    ));
  end if;
  return null;
end;
$$;

revoke all on function private.complaint_files_removed() from public, anon, authenticated, service_role;

create trigger complaint_files_removed
  after delete on public.complaint_files
  for each row execute function private.complaint_files_removed();

-- The scan-document verdict for a complaint file, as document_set_scan_status for candidate documents: only the pending
-- row of that object moves, and a file whose stored type or size is not the one declared becomes rejected. A repeat
-- leaves the row as it is and returns its status.
create function public.complaint_file_set_scan_status(p_file uuid, p_path text, p_status text, p_mime text, p_size bigint)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if p_status is null or p_status not in ('skipped', 'clean', 'rejected') then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'status';
  end if;

  update public.complaint_files f
  set scan_status = case
    when p_status = 'rejected' or f.mime is distinct from p_mime or f.size_bytes is distinct from p_size then 'rejected'
    else p_status
  end
  where f.id = p_file and f.storage_path = p_path and f.scan_status = 'pending'
  returning f.scan_status into v_status;
  if found then
    return v_status;
  end if;

  select f.scan_status into v_status from public.complaint_files f where f.id = p_file and f.storage_path = p_path;
  if not found then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;
  return v_status;
end;
$$;

revoke all on function public.complaint_file_set_scan_status(uuid, text, text, text, bigint) from public, anon, authenticated, service_role;
grant execute on function public.complaint_file_set_scan_status(uuid, text, text, text, bigint) to service_role;

-- private.rescan_pending_documents of 20261231100000 with the complaint files, announced again for one day.
create or replace function private.rescan_pending_documents() returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_object storage.objects;
  v_sent integer := 0;
begin
  for v_object in
    select o.* from (
      select d.bucket_id, d.storage_path as name, d.created_at as since, interval '1 day' as horizon
      from public.worker_documents d
      where d.scan_status = 'pending' and d.deleted_at is null
      union all
      select 'partner-documents', l.evidence_path, null, interval '1 day'
      from public.partner_licences l
      where l.evidence_scan_status = 'pending'
      union all
      select 'partner-response-documents', r.storage_path, null, interval '30 days'
      from public.partner_response_documents r
      where r.scan_status = 'pending'
      union all
      select 'complaint-files', c.storage_path, null, interval '1 day'
      from public.complaint_files c
      where c.scan_status = 'pending'
    ) p
    join storage.objects o on o.bucket_id = p.bucket_id and o.name = p.name
    where coalesce(p.since, o.created_at) < now() - interval '2 minutes'
      and coalesce(p.since, o.created_at) > now() - p.horizon
    order by coalesce(p.since, o.created_at)
    limit 100
  loop
    exit when not private.scan_document_post(v_object);
    v_sent := v_sent + 1;
  end loop;
  return v_sent;
end;
$$;

-- Making a complaint ---------------------------------------------------------------------------------------------------------

-- A complaint of the signed-in caller. p_files is an array of at most three {name, mime, size}: a name the web tier made
-- safe (letters, digits, dot, underscore, hyphen), a PDF, JPEG or PNG, 1 byte to 15 MB. At most five complaints a day per
-- account (CHARA_RATE_LIMITED). Writes the report, a pending row per file and the audit row report.submitted (never the
-- text); answers the reference and the object names in the order of p_files, for the web tier to sign upload URLs.
create function public.submit_complaint(
  p_category public.report_category,
  p_details text,
  p_requested_outcome text,
  p_good_faith boolean,
  p_incident_on date default null,
  p_related_reference text default null,
  p_files jsonb default '[]'
) returns table (reference text, files jsonb)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_details text := btrim(p_details, E' \t\r\n');
  v_outcome text := btrim(p_requested_outcome, E' \t\r\n');
  v_reference text := nullif(btrim(p_related_reference, E' \t\r\n'), '');
  v_files jsonb := coalesce(p_files, '[]');
  v_file jsonb;
  v_file_id uuid;
  v_path text;
  v_paths jsonb := '[]';
  v_id bigint;
begin
  if v_uid is null then
    raise exception 'CHARA_FORBIDDEN' using detail = 'sign_in_required';
  end if;
  if p_category is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'category';
  end if;
  if v_details is null or char_length(v_details) not between 20 and 2000 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'details';
  end if;
  if v_outcome is null or char_length(v_outcome) not between 5 and 1000 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'outcome';
  end if;
  if char_length(v_reference) > 300 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'reference';
  end if;
  if p_incident_on < date '2000-01-01' or p_incident_on > current_date + 1 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'incident_on';
  end if;
  if p_good_faith is not true then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'good_faith';
  end if;
  if jsonb_typeof(v_files) <> 'array' or jsonb_array_length(v_files) > 3 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'files';
  end if;
  for v_file in select e.value from jsonb_array_elements(v_files) e loop
    if jsonb_typeof(v_file) <> 'object'
       or coalesce(v_file ->> 'name', '') !~ '^[A-Za-z0-9._-]{1,100}$' or v_file ->> 'name' ~ '^\.+$'
       or coalesce(v_file ->> 'mime', '') not in ('application/pdf', 'image/jpeg', 'image/png')
       or coalesce(case when v_file ->> 'size' ~ '^[0-9]{1,9}$' then (v_file ->> 'size')::bigint end, 0) not between 1 and 15728640 then
      raise exception 'CHARA_INVALID_INPUT' using detail = 'file';
    end if;
  end loop;

  perform pg_advisory_xact_lock(hashtextextended('complaint:' || v_uid::text, 0));
  if (select count(*) from public.reports r
      where r.reporter_user_id = v_uid and r.target_type = 'complaint' and r.created_at > now() - interval '1 day') >= 5 then
    raise exception 'CHARA_RATE_LIMITED';
  end if;

  insert into public.reports (
    target_type, category, details, reporter_user_id, good_faith_confirmed, incident_on, requested_outcome, related_reference
  ) values ('complaint', p_category, v_details, v_uid, true, p_incident_on, v_outcome, v_reference)
  returning id into v_id;

  for v_file in select e.value from jsonb_array_elements(v_files) with ordinality e order by e.ordinality loop
    v_file_id := gen_random_uuid();
    v_path := v_uid::text || '/' || v_file_id::text || '/' || (v_file ->> 'name');
    insert into public.complaint_files (id, report_id, storage_path, file_name, mime, size_bytes)
    values (v_file_id, v_id, v_path, v_file ->> 'name', v_file ->> 'mime', (v_file ->> 'size')::bigint);
    v_paths := v_paths || to_jsonb(v_path);
  end loop;

  perform audit.record(
    'report.submitted', 'report', v_id::text,
    jsonb_strip_nulls(jsonb_build_object(
      'target_type', 'complaint', 'category', p_category, 'files', jsonb_array_length(v_files),
      'request_id', private.request_id()
    ))
  );
  reference := private.report_reference(v_id);
  files := v_paths;
  return next;
end;
$$;

revoke all on function public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb) to authenticated;

-- Staff ----------------------------------------------------------------------------------------------------------------------

-- What a complaint adds to admin_get_report, for Trust & Safety and the Platform Administrator: the date, the outcome
-- asked for, the reference and the files. CHARA_NOT_FOUND for any other report.
create function public.admin_get_complaint(p_id bigint) returns table (
  incident_on date,
  requested_outcome text,
  related_reference text,
  files jsonb
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform private.assert_staff(array['trust_safety', 'admin']::public.platform_role[]);
  return query
  select
    r.incident_on, r.requested_outcome, r.related_reference,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', f.id, 'file_name', f.file_name, 'size_bytes', f.size_bytes, 'scan_status', f.scan_status
      ) order by f.created_at, f.file_name)
      from public.complaint_files f where f.report_id = r.id
    ), '[]')
  from public.reports r
  where r.id = p_id and r.target_type = 'complaint';
  if not found then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.admin_get_complaint(bigint) from public, anon, authenticated, service_role;
grant execute on function public.admin_get_complaint(bigint) to authenticated;

-- The broker of complaint files, called by document-url with the caller's token, which then signs a 60-second download
-- link: for Trust & Safety or the Platform Administrator at aal2; CHARA_NOT_FOUND for an unknown file,
-- CHARA_DOCUMENT_NOT_SCANNED unless it was scanned skipped or clean. Writes the audit row complaint_file.opened. A
-- complaint file is what the complainant sent to staff, never a candidate document.
create function public.complaint_file_access_grant(p_file uuid)
returns table (bucket_id text, object_path text, file_name text)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_file public.complaint_files;
begin
  perform private.assert_staff(array['trust_safety', 'admin']::public.platform_role[]);
  select * into v_file from public.complaint_files f where f.id = p_file;
  if not found then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;
  if v_file.scan_status not in ('skipped', 'clean') then
    raise exception 'CHARA_DOCUMENT_NOT_SCANNED';
  end if;
  perform audit.record('complaint_file.opened', 'report', v_file.report_id::text, jsonb_build_object('file_id', v_file.id));
  return query select 'complaint-files'::text, v_file.storage_path, v_file.file_name;
end;
$$;

revoke all on function public.complaint_file_access_grant(uuid) from public, anon, authenticated, service_role;
grant execute on function public.complaint_file_access_grant(uuid) to authenticated;

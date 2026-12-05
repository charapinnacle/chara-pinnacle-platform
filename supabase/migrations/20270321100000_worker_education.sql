-- Education on the candidate passport (owner decision 2026-12-05): school, college or university, the qualification,
-- an optional field of study and optional years. It follows worker_training: the owner reads and writes it through the
-- Data API under row level security, the list limit is the setting worker_education_max, and it goes with the passport
-- (on delete cascade). Organisations see it only in a full profile the worker made visible (get_worker_full_profile);
-- the Find Workers card does not show it. The copy of the user's data (account_ops_export_data) now holds it, with the
-- city and the full-profile switch of 2026-12-04 and 2026-12-05 that it did not yet hold.

insert into private.settings (key, value) values ('worker_education_max', '10');
insert into private.setting_rules (key, value_type, min, max, label, release_feature) values
  ('worker_education_max', 'integer', 1, 30, 'Education entries per passport', null);

create table public.worker_education (
  id uuid primary key default gen_random_uuid(),
  worker_user_id uuid not null references public.worker_profiles (user_id) on delete cascade,
  institution text not null constraint worker_education_institution_check check (
    institution = btrim(institution) and char_length(institution) between 2 and 160 and institution !~ '[[:cntrl:]]'
  ),
  qualification text not null constraint worker_education_qualification_check check (
    qualification = btrim(qualification) and char_length(qualification) between 2 and 120 and qualification !~ '[[:cntrl:]]'
  ),
  field_of_study text constraint worker_education_field_of_study_check check (
    field_of_study = btrim(field_of_study) and char_length(field_of_study) between 1 and 120 and field_of_study !~ '[[:cntrl:]]'
  ),
  start_year smallint constraint worker_education_start_year_check check (start_year >= 1950),
  end_year smallint constraint worker_education_end_year_check check (end_year >= 1950),
  created_at timestamptz not null default now(),
  constraint worker_education_years_check check (end_year is null or start_year is null or end_year >= start_year)
);

comment on table public.worker_education is
  'Education of the candidate passport: institution, qualification, optional field of study and years. Owner only.';
comment on column public.worker_education.end_year is
  'Null while studying or unknown; up to six years ahead for an expected graduation, checked by worker_education_normalize.';

create index worker_education_worker_idx on public.worker_education (worker_user_id, end_year desc);

-- An empty optional value is stored as null; the bounds that move with the calendar are checked here, as for training.
create function private.worker_education_normalize() returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_year integer := extract(year from now() at time zone 'utc');
begin
  if btrim(new.field_of_study) = '' then
    new.field_of_study := null;
  end if;
  if new.start_year > v_year then
    raise exception 'new row for relation "worker_education" violates check constraint "worker_education_start_year_check"'
      using errcode = 'check_violation', table = 'worker_education', column = 'start_year',
        constraint = 'worker_education_start_year_check';
  end if;
  if new.end_year > v_year + 6 then
    raise exception 'new row for relation "worker_education" violates check constraint "worker_education_end_year_check"'
      using errcode = 'check_violation', table = 'worker_education', column = 'end_year',
        constraint = 'worker_education_end_year_check';
  end if;
  return new;
end;
$$;
revoke all on function private.worker_education_normalize() from public, anon, authenticated, service_role;

create trigger worker_education_normalize before insert or update on public.worker_education
  for each row execute function private.worker_education_normalize();
alter table public.worker_education enable always trigger worker_education_normalize;

create trigger worker_education_limit before insert on public.worker_education
  for each row execute function private.worker_list_limit('worker_education_max');
alter table public.worker_education enable always trigger worker_education_limit;

create trigger worker_education_touch_profile after insert or update or delete on public.worker_education
  for each row execute function private.worker_list_touch_profile();
alter table public.worker_education enable always trigger worker_education_touch_profile;

alter table public.worker_education enable row level security;
alter table public.worker_education force row level security;

grant select, insert, delete on public.worker_education to authenticated;
grant update (institution, qualification, field_of_study, start_year, end_year) on public.worker_education to authenticated;

create policy worker_education_select_own on public.worker_education
  for select to authenticated using (worker_user_id = (select auth.uid()));
create policy worker_education_insert_own on public.worker_education
  for insert to authenticated with check (worker_user_id = (select auth.uid()));
create policy worker_education_update_own on public.worker_education
  for update to authenticated
  using (worker_user_id = (select auth.uid())) with check (worker_user_id = (select auth.uid()));
create policy worker_education_delete_own on public.worker_education
  for delete to authenticated using (worker_user_id = (select auth.uid()));

-- get_worker_full_profile of 20270320100000_full_worker_profile.sql with the education.
create or replace function public.get_worker_full_profile(p_org uuid, p_card uuid) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_user uuid := private.full_profile_worker(p_org, p_card);
  v_repeat integer := (select (value #>> '{}')::integer from private.settings where key = 'document_access_repeat_seconds');
  v_result jsonb;
begin
  if v_user is null then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;
  perform private.check_rate_limit('worker_search', v_uid);
  if not exists (
    select 1 from audit.document_access_log l
    where l.accessed_at > now() - make_interval(secs => coalesce(v_repeat, 0))
      and l.accessed_by = v_uid and l.worker_user_id = v_user and l.purpose = 'full_profile_view'
  ) then
    insert into audit.document_access_log (document_id, worker_user_id, organization_id, accessed_by, purpose)
    values (null, v_user, p_org, v_uid, 'full_profile_view');
  end if;

  select jsonb_build_object(
    'card_id', w.card_id,
    'first_name', w.first_name,
    'last_name', w.last_name,
    'headline', w.headline,
    'current_city', w.current_city,
    'current_country', w.current_country,
    'occupation', (select o.label from public.occupations o where o.code = w.occupation_id),
    'years_experience', w.years_experience,
    'availability', w.availability,
    'available_from', w.available_from,
    'skills', coalesce((select jsonb_agg(s.skill order by lower(s.skill)) from public.worker_skills s where s.worker_user_id = w.user_id), '[]'),
    'languages', coalesce((
      select jsonb_agg(jsonb_build_object('code', l.language_code, 'level', l.cefr_level) order by l.language_code)
      from public.worker_languages l where l.worker_user_id = w.user_id), '[]'),
    'employment_history', coalesce((
      select jsonb_agg(jsonb_build_object('role', h.role, 'employer_name', h.employer_name, 'country_code', h.country_code,
        'from_month', to_char(h.from_month, 'YYYY-MM'), 'to_month', to_char(h.to_month, 'YYYY-MM'))
        order by h.from_month desc, h.role)
      from public.worker_employment_history h where h.worker_user_id = w.user_id), '[]'),
    'training', coalesce((
      select jsonb_agg(jsonb_build_object('course', t.course, 'provider', t.provider, 'year_completed', t.year_completed)
        order by t.year_completed desc, t.course)
      from public.worker_training t where t.worker_user_id = w.user_id), '[]'),
    'education', coalesce((
      select jsonb_agg(jsonb_build_object('institution', e.institution, 'qualification', e.qualification,
        'field_of_study', e.field_of_study, 'start_year', e.start_year, 'end_year', e.end_year)
        order by e.end_year desc nulls first, e.created_at)
      from public.worker_education e where e.worker_user_id = w.user_id), '[]'),
    'preferred_countries', coalesce((
      select jsonb_agg(c.country_code order by c.country_code) from public.worker_preferred_countries c where c.worker_user_id = w.user_id), '[]'),
    'work_authorizations', coalesce((
      select jsonb_agg(jsonb_build_object('country', a.country_code, 'expires_on', a.expires_on) order by a.country_code)
      from public.worker_work_authorizations a where a.worker_user_id = w.user_id), '[]'),
    'documents', coalesce((
      select jsonb_agg(jsonb_build_object('id', d.id, 'title', d.title, 'type', d.type, 'size_bytes', d.size_bytes)
        order by d.type, d.created_at desc)
      from public.worker_documents d
      where d.worker_user_id = w.user_id and d.deleted_at is null and d.scan_status in ('clean', 'skipped')), '[]')
  ) into v_result
  from public.worker_profiles w where w.user_id = v_user;
  return v_result;
end;
$$;

-- account_ops_export_data of 20270214100000_messaging_retention_erasure.sql with the education, the city and the
-- full-profile switch.
create or replace function public.account_ops_export_data(p_export uuid) returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid;
begin
  select r.user_id into v_uid from public.data_export_requests r where r.id = p_export and r.status = 'queued';
  if not found then
    return null;
  end if;

  return jsonb_build_object(
    'user_id', v_uid,
    'sections', jsonb_build_object(
      'account', (
        select jsonb_build_object(
          'user_id', p.id, 'email', u.email, 'display_name', p.display_name, 'account_kind', p.account_kind,
          'preferred_language', p.preferred_lang, 'status', p.status, 'created_at', p.created_at,
          'deletion_requested_at', p.deleted_at, 'last_sign_in_at', u.last_sign_in_at)
        from public.profiles p left join auth.users u on u.id = p.id
        where p.id = v_uid),
      'passport', (
        select jsonb_build_object(
          'first_name', w.first_name, 'last_name', w.last_name, 'headline', w.headline,
          'current_country', w.current_country, 'current_city', w.current_city, 'occupation', o.label, 'years_experience', w.years_experience,
          'availability', w.availability, 'available_from', w.available_from, 'searchable', w.searchable,
          'created_at', w.created_at,
          'skills', coalesce((select jsonb_agg(s.skill order by s.skill) from public.worker_skills s where s.worker_user_id = v_uid), '[]'),
          'languages', coalesce((select jsonb_agg(jsonb_build_object('language', l.language_code, 'level', l.cefr_level) order by l.language_code)
                                 from public.worker_languages l where l.worker_user_id = v_uid), '[]'),
          'preferred_countries', coalesce((select jsonb_agg(c.country_code order by c.country_code)
                                           from public.worker_preferred_countries c where c.worker_user_id = v_uid), '[]'),
          'work_authorizations', coalesce((select jsonb_agg(jsonb_build_object('country', a.country_code, 'expires_on', a.expires_on) order by a.country_code)
                                           from public.worker_work_authorizations a where a.worker_user_id = v_uid), '[]'),
          'training', coalesce((select jsonb_agg(jsonb_build_object('course', t.course, 'provider', t.provider, 'year_completed', t.year_completed)
                                                 order by t.year_completed desc, t.created_at, t.id)
                                from public.worker_training t where t.worker_user_id = v_uid), '[]'),
          'education', coalesce((select jsonb_agg(jsonb_build_object('institution', e.institution, 'qualification', e.qualification,
                                                   'field_of_study', e.field_of_study, 'start_year', e.start_year, 'end_year', e.end_year)
                                                  order by e.end_year desc nulls first, e.created_at, e.id)
                                 from public.worker_education e where e.worker_user_id = v_uid), '[]'),
          'employment_history', coalesce((select jsonb_agg(jsonb_build_object(
                                            'role', h.role, 'employer_name', h.employer_name, 'country', h.country_code,
                                            'from_month', to_char(h.from_month, 'YYYY-MM'), 'to_month', to_char(h.to_month, 'YYYY-MM'))
                                            order by h.from_month desc, h.created_at, h.id)
                                          from public.worker_employment_history h where h.worker_user_id = v_uid), '[]'),
          'preferred_industries', coalesce((select jsonb_agg(i.name order by i.code)
                                            from public.worker_preferred_industries p join public.industries i on i.code = p.industry_code
                                            where p.worker_user_id = v_uid), '[]'),
          'preferred_employment_types', coalesce((select jsonb_agg(e.employment_type order by e.employment_type)
                                                  from public.worker_preferred_employment_types e where e.worker_user_id = v_uid), '[]'),
          'find_workers', jsonb_build_object(
            'visible', w.searchable, 'show_training', w.card_show_training,
            'show_employment_history', w.card_show_employment_history, 'show_industries', w.card_show_industries,
            'show_full_profile', w.card_show_full_profile,
            'confirmation_requested_at', w.visibility_reminded_at))
        from public.worker_profiles w left join public.occupations o on o.code = w.occupation_id
        where w.user_id = v_uid),
      'documents', coalesce((
        select jsonb_agg(jsonb_build_object(
          'title', d.title, 'type', d.type, 'file_name', d.file_name, 'mime', d.mime, 'size_bytes', d.size_bytes,
          'expires_on', d.expires_on, 'uploaded_at', d.created_at,
          'file', case when d.scan_status in ('clean', 'skipped') then 'documents/' || d.id::text || '/' || d.file_name end)
          || case when d.scan_status in ('clean', 'skipped') then '{}'::jsonb
               else jsonb_build_object('note', 'Not included because the file has not passed its check.') end
          order by d.created_at, d.id)
        from public.worker_documents d where d.worker_user_id = v_uid and d.deleted_at is null), '[]'),
      'applications', coalesce((
        select jsonb_agg(jsonb_build_object(
          'vacancy', j.title, 'employer', o.display_name, 'status', a.status, 'cover_note', a.cover_note,
          'applied_at', a.created_at,
          'history', coalesce((select jsonb_agg(jsonb_build_object('from', e.from_status, 'to', e.to_status, 'at', e.created_at) order by e.created_at, e.id)
                               from public.application_events e where e.application_id = a.id), '[]')) order by a.created_at, a.id)
        from public.job_applications a
        join public.jobs j on j.id = a.job_id
        join public.organizations o on o.id = a.organization_id
        where a.worker_user_id = v_uid), '[]'),
      'passport_shares', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'shared_at', s.created_at, 'expires_at', s.expires_at, 'revoked_at', s.revoked_at,
          'scope', s.scope) order by s.created_at, s.id)
        from public.passport_shares s join public.organizations o on o.id = s.organization_id
        where s.worker_user_id = v_uid), '[]'),
      'document_access', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'document', d.title, 'purpose', l.purpose, 'accessed_at', l.accessed_at)
          order by l.accessed_at, l.id)
        from audit.document_access_log l
        left join public.organizations o on o.id = l.organization_id
        left join public.worker_documents d on d.id = l.document_id
        where l.worker_user_id = v_uid and l.organization_id is not null), '[]'),
      'saved_vacancies', coalesce((
        select jsonb_agg(jsonb_build_object('vacancy', j.title, 'employer', o.display_name, 'saved_at', s.created_at)
          order by s.created_at, s.job_id)
        from public.saved_jobs s
        join public.jobs j on j.id = s.job_id
        join public.organizations o on o.id = j.organization_id
        where s.worker_user_id = v_uid), '[]'),
      'followed_companies', coalesce((
        select jsonb_agg(jsonb_build_object('company', o.display_name, 'followed_at', f.created_at)
          order by f.created_at, f.organization_id)
        from public.follows f join public.organizations o on o.id = f.organization_id
        where f.user_id = v_uid), '[]'),
      'consents', coalesce((
        select jsonb_agg(jsonb_build_object('purpose', c.purpose, 'version', c.version, 'action', c.action, 'at', c.created_at)
          order by c.created_at, c.id)
        from public.consents c where c.user_id = v_uid), '[]'),
      'notifications', coalesce((
        select jsonb_agg(jsonb_build_object('kind', n.kind, 'created_at', n.created_at, 'emailed_at', n.sent_at, 'read_at', n.read_at)
          order by n.created_at, n.id)
        from public.notifications n where n.user_id = v_uid), '[]'),
      'notification_preferences', (
        select jsonb_build_object('application_digest', np.digest, 'email_kinds', np.email_kinds)
        from public.notification_preferences np where np.user_id = v_uid),
      'organization_memberships', coalesce((
        select jsonb_agg(jsonb_build_object('organization', o.display_name, 'role', m.role, 'accepted_at', m.accepted_at)
          order by o.display_name)
        from public.organization_members m join public.organizations o on o.id = m.organization_id
        where m.user_id = v_uid), '[]'),
      'organization_invitations', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'role', i.role, 'invited_at', i.created_at, 'expires_at', i.expires_at,
          'accepted_at', i.accepted_at) order by i.created_at, i.id)
        from public.organization_invitations i
        join public.organizations o on o.id = i.organization_id
        join auth.users u on u.id = v_uid
        where lower(i.email::text) = lower(u.email)), '[]'),
      'ownership_transfers', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'direction', case when t.from_user_id = v_uid then 'given' else 'received' end,
          'created_at', t.created_at, 'accepted_at', t.accepted_at, 'cancelled_at', t.cancelled_at) order by t.created_at, t.id)
        from public.organization_ownership_transfers t join public.organizations o on o.id = t.organization_id
        where t.from_user_id = v_uid or t.to_user_id = v_uid), '[]'),
      'reports', coalesce((
        select jsonb_agg(jsonb_build_object(
          'reference', private.report_reference(r.id), 'about', r.target_type, 'category', r.category, 'details', r.details,
          'status', r.status, 'reported_at', r.created_at, 'closed_at', r.handled_at) order by r.created_at, r.id)
        from public.reports r where r.reporter_user_id = v_uid), '[]'),
      'appeals', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'grounds', a.grounds, 'status', a.status, 'reasons', a.reasons,
          'lodged_at', a.lodged_at, 'decided_at', a.decided_at) order by a.lodged_at, a.id)
        from public.appeals a left join public.organizations o on o.id = a.organization_id
        where a.appellant_user_id = v_uid), '[]'),
      'platform_roles', coalesce((
        select jsonb_agg(jsonb_build_object('role', s.role, 'granted_at', s.granted_at, 'revoked_at', s.revoked_at)
          order by s.granted_at, s.id)
        from public.platform_staff s where s.user_id = v_uid), '[]'),
      'activity', coalesce((
        select jsonb_agg(jsonb_build_object('action', l.action, 'about', l.entity_type, 'at', l.created_at, 'ip', host(l.ip))
          order by l.created_at, l.id)
        from audit.log l where l.actor_id = v_uid), '[]'),
      'submissions', coalesce((
        select jsonb_agg(x.item order by x.at, x.id)
        from (
          select s.created_at as at, s.id, jsonb_build_object(
            'side', 'candidate', 'job_order', private.submission_candidate_title(r), 'destination', r.country_code,
            'partner', o.display_name, 'status', s.status, 'partner_note', s.note, 'requested_at', s.created_at,
            'answered_at', s.decided_at, 'approved_at', s.worker_approved_at, 'withdrawn_at', s.withdrawn_at,
            'shared_documents', coalesce((
              select jsonb_agg(d.title order by d.title)
              from public.passport_shares sh
              join public.worker_documents d on d.worker_user_id = v_uid and sh.scope ? d.id::text
              where sh.id = s.passport_share_id), '[]'),
            'history', coalesce((
              select jsonb_agg(jsonb_build_object('from', e.from_status, 'to', e.to_status, 'note', e.note, 'at', e.created_at)
                order by e.created_at, e.id)
              from public.submission_events e where e.submission_id = s.id), '[]')) as item
          from public.candidate_submissions s
          join public.workforce_requirements r on r.id = s.requirement_id
          join public.organizations o on o.id = s.organization_id
          where s.worker_user_id = v_uid
          union all
          select s.created_at, s.id, jsonb_build_object(
            'side', 'partner', 'organization', o.display_name,
            'job_order', case when private.requirement_named_to(r.id, s.organization_id) then r.title
                              else private.job_order_neutral_title(r.id) end,
            'status', s.status, 'sent_at', s.created_at, 'answered_at', s.decided_at, 'withdrawn_at', s.withdrawn_at)
          from public.candidate_submissions s
          join public.workforce_requirements r on r.id = s.requirement_id
          join public.organizations o on o.id = s.organization_id
          where s.submitted_by = v_uid
        ) x), '[]'),
      'requirements', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'title', r.title, 'destination', r.country_code,
          'workers_needed', r.workers_needed, 'status', r.status, 'created_at', r.created_at, 'published_at', r.published_at,
          'status_changed_at', r.status_changed_at) order by r.created_at, r.id)
        from public.workforce_requirements r join public.organizations o on o.id = r.organization_id
        where r.created_by = v_uid), '[]'),
      'partner_responses', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name,
          'job_order', case when private.requirement_named_to(r.id, p.organization_id) then r.title
                            else private.job_order_neutral_title(r.id) end,
          'status', p.status, 'version', p.version, 'sent_at', p.created_at, 'decided_at', p.decided_at,
          'withdrawn_at', p.withdrawn_at) order by p.created_at, p.id)
        from public.partner_responses p
        join public.workforce_requirements r on r.id = p.requirement_id
        join public.organizations o on o.id = p.organization_id
        where p.created_by = v_uid), '[]'),
      'conversations', coalesce((
        select jsonb_agg(x.item order by x.at, x.id)
        from (
          select c.created_at as at, c.id, jsonb_build_object(
            'conversation_id', c.id, 'side', 'candidate', 'context', c.context_type, 'with', l.counterpart_name,
            'about', l.context_title, 'opened_at', c.created_at, 'last_message_at', c.last_message_at) as item
          from public.conversation_participants p
          join public.conversations c on c.id = p.conversation_id
          cross join lateral private.conversation_labels(c, null) l
          where p.user_id = v_uid
          union all
          select c.created_at, c.id, jsonb_build_object(
            'conversation_id', c.id, 'side', 'organization', 'organization', o.display_name, 'context', c.context_type,
            'with', case when l.counterpart_kind = 'organization' then l.counterpart_name end,
            'about', l.context_title, 'opened_at', c.created_at, 'last_message_at', c.last_message_at)
          from (select distinct m.conversation_id, m.sender_organization_id from public.messages m
                where m.sender_user_id = v_uid and m.sender_organization_id is not null) s
          join public.conversations c on c.id = s.conversation_id
          join public.organizations o on o.id = s.sender_organization_id
          cross join lateral private.conversation_labels(c, s.sender_organization_id) l
        ) x), '[]'),
      'messages', coalesce((
        select jsonb_agg(jsonb_build_object(
          'conversation_id', m.conversation_id, 'organization', o.display_name, 'kind', m.kind, 'text', m.body,
          'sent_at', m.created_at) order by m.created_at, m.id)
        from public.messages m left join public.organizations o on o.id = m.sender_organization_id
        where m.sender_user_id = v_uid), '[]'),
      'contact_requests', coalesce((
        select jsonb_agg(x.item order by x.at, x.id)
        from (
          select r.created_at as at, r.id, jsonb_build_object(
            'side', 'worker', 'organization', o.display_name, 'organization_type', o.type, 'based_in', o.based_in_country,
            'message', r.message, 'vacancy', j.title, 'destination', r.destination_country,
            'status', private.contact_request_status_now(r.status, r.expires_at), 'sent_at', r.created_at,
            'expires_at', r.expires_at, 'answered_at', r.responded_at, 'withdrawn_at', r.withdrawn_at) as item
          from public.contact_requests r
          join public.organizations o on o.id = r.organization_id
          left join public.jobs j on j.id = r.job_id
          where r.worker_user_id = v_uid
          union all
          select r.created_at, r.id, jsonb_build_object(
            'side', 'organization', 'organization', o.display_name, 'message', r.message, 'vacancy', j.title,
            'destination', r.destination_country, 'status', private.contact_request_status_now(r.status, r.expires_at),
            'sent_at', r.created_at, 'answered_at', r.responded_at, 'withdrawn_at', r.withdrawn_at)
          from public.contact_requests r
          join public.organizations o on o.id = r.organization_id
          left join public.jobs j on j.id = r.job_id
          where r.sent_by = v_uid
        ) x), '[]'),
      'job_invitations', coalesce((
        select jsonb_agg(jsonb_build_object(
          'organization', o.display_name, 'vacancy', j.title, 'conversation_id', c.conversation_id, 'status', c.status,
          'sent_at', c.created_at, 'status_changed_at', c.status_changed_at) order by c.created_at, c.id)
        from public.connections c
        join public.organizations o on o.id = c.from_organization_id
        left join public.jobs j on j.id = c.job_id
        where c.to_user_id = v_uid), '[]'),
      'data_exports', coalesce((
        select jsonb_agg(jsonb_build_object('requested_at', r.requested_at, 'ready_at', r.ready_at, 'expires_at', r.expires_at)
          order by r.requested_at, r.id)
        from public.data_export_requests r where r.user_id = v_uid), '[]')
    ),
    'files', coalesce((
      select jsonb_agg(jsonb_build_object(
        'bucket_id', d.bucket_id, 'path', d.storage_path, 'name', 'documents/' || d.id::text || '/' || d.file_name,
        'size_bytes', d.size_bytes) order by d.created_at, d.id)
      from public.worker_documents d
      where d.worker_user_id = v_uid and d.deleted_at is null and d.scan_status in ('clean', 'skipped')), '[]')
  );
end;
$$;

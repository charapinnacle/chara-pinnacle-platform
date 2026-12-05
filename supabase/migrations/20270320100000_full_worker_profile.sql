-- The full profile of a worker in Find Workers (owner decision 2026-12-05). A worker whose card is listed can also make
-- the full profile visible: name, city, the whole passport and the documents that passed the upload check. Companies that
-- may search workers (private.assert_worker_searcher: a member of an active employer, or of a listed and visible partner,
-- with worker_search in a paid plan) open it from the card, unless the direct-hiring rule of the worker's country for the
-- company's country blocks direct contact or asks for a licensed partner the company is not (the rule of contact
-- requests). Every opening and every document download is written to audit.document_access_log, which the worker reads
-- as the access log. Hiding the card turns the full profile off with it, so a later opt-in starts from the anonymous
-- card again.

alter table public.worker_profiles add column card_show_full_profile boolean not null default false;

create function private.worker_profiles_full_profile_follows_card() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not new.searchable then
    new.card_show_full_profile := false;
  end if;
  return new;
end;
$$;
revoke all on function private.worker_profiles_full_profile_follows_card() from public, anon, authenticated, service_role;

create trigger worker_profiles_full_profile_follows_card
  before update of searchable on public.worker_profiles
  for each row when (old.searchable and not new.searchable)
  execute function private.worker_profiles_full_profile_follows_card();

-- An opening of a full profile is a row without a document.
alter table audit.document_access_log alter column document_id drop not null;
alter table audit.document_access_log drop constraint document_access_log_purpose_check;
alter table audit.document_access_log add constraint document_access_log_purpose_check
  check (purpose in ('application_review', 'owner_download', 'submission_review', 'full_profile', 'full_profile_view')) not valid;
alter table audit.document_access_log validate constraint document_access_log_purpose_check;
alter table audit.document_access_log add constraint document_access_log_document_check
  check (document_id is not null or purpose = 'full_profile_view');

-- The caller's own switch. On needs a listed card (CHARA_INVALID_STATE not_listed); off is always allowed. One audit row
-- worker.full_profile_visibility_changed when it changes. Answers the new state.
create function public.set_full_profile_visibility(p_visible boolean) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := private.find_workers_worker();
  v_profile public.worker_profiles;
begin
  if p_visible is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_visible';
  end if;
  select * into v_profile from public.worker_profiles w where w.user_id = v_uid for update;
  if not found then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;
  if p_visible and not exists (select 1 from private.worker_cards c where c.user_id = v_uid and c.listed) then
    raise exception 'CHARA_INVALID_STATE' using detail = 'not_listed';
  end if;
  if v_profile.card_show_full_profile = p_visible then
    return p_visible;
  end if;
  update public.worker_profiles set card_show_full_profile = p_visible where user_id = v_uid;
  perform audit.record('worker.full_profile_visibility_changed', 'worker_profile', v_uid::text,
    jsonb_build_object('visible', p_visible));
  return p_visible;
end;
$$;
revoke all on function public.set_full_profile_visibility(boolean) from public, anon, authenticated, service_role;
grant execute on function public.set_full_profile_visibility(boolean) to authenticated;

-- The worker behind p_card when p_org may open the full profile, else null. Raises what assert_worker_searcher raises
-- for the organisation itself.
create function private.full_profile_worker(p_org uuid, p_card uuid) returns uuid
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_org public.organizations := private.assert_worker_searcher(p_org);
  v_user uuid;
  v_country text;
  v_contact text;
begin
  select w.user_id, w.current_country into v_user, v_country
  from public.worker_profiles w
  join private.worker_cards c on c.user_id = w.user_id
  where w.card_id = p_card and c.listed and w.card_show_full_profile;
  if v_user is null then
    return null;
  end if;
  select d.direct_contact into v_contact
  from private.worker_card_contact(
    v_country, v_org.based_in_country,
    v_org.type <> 'employer' and private.holds_licence_for(p_org, v_org.based_in_country)) d;
  if v_contact in ('blocked', 'partner_required') then
    raise exception 'CHARA_FORBIDDEN' using detail = 'direct_hiring_' || v_contact, errcode = '42501';
  end if;
  return v_user;
end;
$$;
revoke all on function private.full_profile_worker(uuid, uuid) from public, anon, authenticated, service_role;

-- The card ids among p_cards whose full profile p_org may open, for the search page's View full profile buttons.
create function public.full_profile_cards(p_org uuid, p_cards uuid[]) returns setof uuid
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_org public.organizations := private.assert_worker_searcher(p_org);
begin
  if cardinality(p_cards) > 100 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_cards';
  end if;
  return query
  select w.card_id
  from public.worker_profiles w
  join private.worker_cards c on c.user_id = w.user_id
  cross join lateral private.worker_card_contact(
    w.current_country, v_org.based_in_country,
    v_org.type <> 'employer' and private.holds_licence_for(p_org, v_org.based_in_country)) d
  where w.card_id = any (p_cards) and c.listed and w.card_show_full_profile
    and d.direct_contact not in ('blocked', 'partner_required');
end;
$$;
revoke all on function public.full_profile_cards(uuid, uuid[]) from public, anon, authenticated, service_role;
grant execute on function public.full_profile_cards(uuid, uuid[]) to authenticated;

-- The full profile, counted against the worker search allowance and written to the worker's access log (one row per
-- organisation and window of document_access_repeat_seconds). CHARA_NOT_FOUND when the card is not listed with a
-- visible full profile.
create function public.get_worker_full_profile(p_org uuid, p_card uuid) returns jsonb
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
revoke all on function public.get_worker_full_profile(uuid, uuid) from public, anon, authenticated, service_role;
grant execute on function public.get_worker_full_profile(uuid, uuid) to authenticated;

-- Whether p_org may open the full profile behind p_card, without raising: the organisation's own refusals (plan, release,
-- suspension) and the direct-hiring rule answer false.
create function private.full_profile_allowed(p_org uuid, p_card uuid) returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  return private.full_profile_worker(p_org, p_card) is not null;
exception when others then
  return false;
end;
$$;
revoke all on function private.full_profile_allowed(uuid, uuid) from public, anon, authenticated, service_role;

-- document_access_grant of 20270103100000_candidate_submissions.sql with the purpose full_profile: a member of an
-- organisation that may open the owner's full profile downloads a document of it at aal2.
create or replace function public.document_access_grant(p_document_id uuid, p_purpose text)
returns table (bucket_id text, object_path text, file_name text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_document public.worker_documents;
  v_share uuid;
  v_org uuid;
  v_card uuid;
  v_repeat integer := (select (value #>> '{}')::integer from private.settings where key = 'document_access_repeat_seconds');
begin
  if v_uid is null then
    raise exception 'CHARA_UNAUTHENTICATED' using errcode = '42501';
  end if;
  perform private.check_rate_limit('document_access', v_uid);

  select * into v_document from public.worker_documents d where d.id = p_document_id and d.deleted_at is null;
  if not found then
    raise exception 'CHARA_NOT_FOUND' using errcode = 'P0002';
  end if;

  if v_document.worker_user_id <> v_uid and p_purpose = 'full_profile' then
    select w.card_id into v_card from public.worker_profiles w where w.user_id = v_document.worker_user_id;
    select m.organization_id into v_org
    from public.organization_members m
    where m.user_id = v_uid and m.accepted_at is not null
      and private.full_profile_allowed(m.organization_id, v_card)
    order by m.accepted_at
    limit 1;
    if v_org is null then
      raise exception 'CHARA_FORBIDDEN' using errcode = '42501';
    end if;
    perform private.assert_member_aal2(v_org);
  elsif v_document.worker_user_id <> v_uid then
    select s.id, s.organization_id into v_share, v_org
    from public.passport_shares s
    where s.worker_user_id = v_document.worker_user_id
      and s.organization_id in (select private.member_org_ids())
      and s.scope ? v_document.id::text
      and case p_purpose when 'submission_review' then s.submission_id is not null else s.application_id is not null end
      and private.share_valid(s.id)
    order by (not private.is_aal2() and s.organization_id in (select private.member_org_ids('admin'))), s.created_at desc
    limit 1;
    if v_org is null then
      raise exception 'CHARA_FORBIDDEN' using errcode = '42501';
    end if;
    perform private.assert_member_aal2(v_org);
  end if;

  if (v_document.worker_user_id = v_uid and p_purpose is distinct from 'owner_download')
     or (v_document.worker_user_id <> v_uid and p_purpose is distinct from 'application_review'
         and p_purpose is distinct from 'submission_review' and p_purpose is distinct from 'full_profile') then
    raise exception 'CHARA_FORBIDDEN' using errcode = '42501', detail = 'purpose_mismatch';
  end if;

  if v_document.scan_status not in ('clean', 'skipped') then
    raise exception 'CHARA_DOCUMENT_NOT_SCANNED';
  end if;

  if not exists (
    select 1 from audit.document_access_log l
    where l.accessed_at > now() - make_interval(secs => coalesce(v_repeat, 0))
      and l.accessed_by = v_uid and l.document_id = v_document.id and l.purpose = p_purpose
  ) then
    insert into audit.document_access_log (share_id, document_id, worker_user_id, organization_id, accessed_by, purpose)
    values (v_share, v_document.id, v_document.worker_user_id, v_org, v_uid, p_purpose);
  end if;

  return query select v_document.bucket_id, v_document.storage_path, v_document.file_name;
end;
$$;

-- The city a worker lives in, next to the current country (owner decision 2026-12-04): optional, edited on the passport,
-- and shown to an employer only on an application the worker sent, through the profile snapshot of that application. It is
-- not on the Find Workers card. Erasure removes it from the snapshots with the name, as for every identifying field.

alter table public.worker_profiles
  add column current_city text
    check (char_length(current_city) between 1 and 100 and current_city !~ '[[:cntrl:]]');

grant update (current_city) on public.worker_profiles to authenticated;

-- private.profile_snapshot of 20261028100000_applicant_detail.sql with the city.
create or replace function private.profile_snapshot(p_user uuid) returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'first_name', w.first_name,
    'last_name', w.last_name,
    'headline', w.headline,
    'current_country', w.current_country,
    'current_city', w.current_city,
    'occupation_id', w.occupation_id,
    'occupation', (select o.label from public.occupations o where o.code = w.occupation_id),
    'years_experience', w.years_experience,
    'availability', w.availability,
    'available_from', w.available_from,
    'skills', coalesce((select jsonb_agg(s.skill order by lower(s.skill)) from public.worker_skills s where s.worker_user_id = p_user), '[]'),
    'languages', coalesce((
      select jsonb_agg(jsonb_build_object('code', l.language_code, 'level', l.cefr_level) order by l.language_code)
      from public.worker_languages l where l.worker_user_id = p_user), '[]'),
    'preferred_countries', coalesce((
      select jsonb_agg(c.country_code order by c.country_code) from public.worker_preferred_countries c where c.worker_user_id = p_user), '[]'),
    'work_authorizations', coalesce((
      select jsonb_agg(jsonb_build_object('country', a.country_code, 'expires_on', a.expires_on) order by a.country_code)
      from public.worker_work_authorizations a where a.worker_user_id = p_user), '[]')
  )
  from public.worker_profiles w where w.user_id = p_user
$$;

-- Erasure moves an application to the account's pseudonym and removes the name and the headline from its snapshot
-- (private.erase_account); the city goes with them, whichever erasure function does the moving.
create function private.job_applications_forget_city() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.profile_snapshot := new.profile_snapshot - 'current_city';
  return new;
end;
$$;
revoke all on function private.job_applications_forget_city() from public, anon, authenticated, service_role;

create trigger job_applications_forget_city
  before update of worker_user_id on public.job_applications
  for each row when (new.worker_user_id is distinct from old.worker_user_id)
  execute function private.job_applications_forget_city();

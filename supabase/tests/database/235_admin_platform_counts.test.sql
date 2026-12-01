begin;
select plan(6);

\ir status_fixture.inc

-- The figures of the administration dashboard (20270313100000_admin_platform_counts.sql): only a Platform Administrator
-- at aal2 reads them, and each figure is the count it names.

\set fn 'select * from public.admin_platform_counts()'

select is(
  pg_temp.call_as(null, 'anon', :'fn'), '42501|permission denied for function admin_platform_counts|',
  'a visitor cannot call it'
);
select is(pg_temp.call_as(:'own1', 'authenticated', :'fn'), 'P0001|CHARA_FORBIDDEN|', 'a company user is refused');
select is(pg_temp.call_as(:'st_trust', 'authenticated', :'fn'), 'P0001|CHARA_FORBIDDEN|', 'a Trust & Safety Administrator is refused');
select is(
  pg_temp.call_as(:'st_admin', 'authenticated', :'fn', 'aal1'), 'P0001|CHARA_FORBIDDEN|aal2_required',
  'a Platform Administrator at aal1 is sent to the second step'
);

-- A staffing company waiting for review, so that figure is not zero.
with o as (
  insert into public.organizations (type, slug, legal_name, display_name, based_in_country, review_status, submitted_at)
  values ('staffing_company', 'counts-staffing', 'Counts Staffing Ltd', 'Counts Staffing', 'DE', 'pending_review', now())
  returning id)
insert into public.organization_members (organization_id, user_id, role, accepted_at) select id, :'own2', 'owner', now() from o;

select is(
  (pg_temp.json_as(:'st_admin', :'fn', 'aal2') -> 0)
    - 'signed_in_24h' - 'signed_in_7d' - 'signed_in_30d' - 'new_users_7d' - 'new_users_30d' - 'applications_30d',
  jsonb_build_object(
    'users_total', (select count(*) from auth.users),
    'workers', (select count(*) from public.profiles where account_kind = 'worker'),
    'company_users', (select count(*) from public.profiles where account_kind = 'company'),
    'users_without_kind', (select count(*) from public.profiles where account_kind is null),
    'employers', (select count(*) from public.organizations where type = 'employer'),
    'recruitment_companies', (select count(*) from public.organizations where type = 'recruitment_company'),
    'staffing_companies', (select count(*) from public.organizations where type = 'staffing_company'),
    'partners_onboarding', (select count(*) from public.organizations where type <> 'employer' and review_status = 'onboarding'),
    'partners_waiting', (select count(*) from public.organizations
                         where type <> 'employer' and review_status in ('pending_review', 'info_requested', 're_review')),
    'partners_listed', (select count(*) from public.organizations where type <> 'employer' and review_status = 'listed'),
    'partners_declined', (select count(*) from public.organizations where type <> 'employer' and review_status = 'declined'),
    'searchable_workers', (select count(*) from public.worker_profiles where searchable),
    'open_vacancies', (select count(*) from public.jobs where status = 'open'),
    'applications_total', (select count(*) from public.job_applications),
    'open_requirements', (select count(*) from public.workforce_requirements where status = 'open'),
    'partner_responses', (select count(*) from public.partner_responses),
    'active_subscriptions', (select count(*) from billing.subscriptions where status in ('trialing', 'active', 'past_due'))
  ),
  'a Platform Administrator at aal2 reads each figure as the count it names'
);
select ok(
  (pg_temp.json_as(:'st_admin', :'fn', 'aal2') -> 0 ->> 'partners_waiting')::bigint >= 1,
  'the partner waiting for review is counted'
);

select * from finish();
rollback;

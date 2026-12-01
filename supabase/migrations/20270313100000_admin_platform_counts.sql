-- The system-wide figures of the administration dashboard: who is on the platform and how recently they signed in, the
-- organisations by type and the partners by review state, and the volume of the marketplace. Counts only, as everything
-- the console reads (FR-F1 AC3), for the Platform Administrator as admin_staff_count. Sign-ins are read from
-- auth.users.last_sign_in_at, which the auth server sets at each sign-in.

create function public.admin_platform_counts() returns table (
  users_total bigint,
  workers bigint,
  company_users bigint,
  users_without_kind bigint,
  new_users_7d bigint,
  new_users_30d bigint,
  signed_in_24h bigint,
  signed_in_7d bigint,
  signed_in_30d bigint,
  employers bigint,
  recruitment_companies bigint,
  staffing_companies bigint,
  partners_onboarding bigint,
  partners_waiting bigint,
  partners_listed bigint,
  partners_declined bigint,
  searchable_workers bigint,
  open_vacancies bigint,
  applications_total bigint,
  applications_30d bigint,
  open_requirements bigint,
  partner_responses bigint,
  active_subscriptions bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform private.assert_staff(array['admin']::public.platform_role[]);
  return query
  select
    (select count(*) from auth.users),
    (select count(*) from public.profiles p where p.account_kind = 'worker'),
    (select count(*) from public.profiles p where p.account_kind = 'company'),
    (select count(*) from public.profiles p where p.account_kind is null),
    (select count(*) from auth.users u where u.created_at > now() - interval '7 days'),
    (select count(*) from auth.users u where u.created_at > now() - interval '30 days'),
    (select count(*) from auth.users u where u.last_sign_in_at > now() - interval '24 hours'),
    (select count(*) from auth.users u where u.last_sign_in_at > now() - interval '7 days'),
    (select count(*) from auth.users u where u.last_sign_in_at > now() - interval '30 days'),
    (select count(*) from public.organizations o where o.type = 'employer'),
    (select count(*) from public.organizations o where o.type = 'recruitment_company'),
    (select count(*) from public.organizations o where o.type = 'staffing_company'),
    (select count(*) from public.organizations o where o.type <> 'employer' and o.review_status = 'onboarding'),
    (select count(*) from public.organizations o
     where o.type <> 'employer' and o.review_status in ('pending_review', 'info_requested', 're_review')),
    (select count(*) from public.organizations o where o.type <> 'employer' and o.review_status = 'listed'),
    (select count(*) from public.organizations o where o.type <> 'employer' and o.review_status = 'declined'),
    (select count(*) from public.worker_profiles w where w.searchable),
    (select count(*) from public.jobs j where j.status = 'open'),
    (select count(*) from public.job_applications a),
    (select count(*) from public.job_applications a where a.created_at > now() - interval '30 days'),
    (select count(*) from public.workforce_requirements r where r.status = 'open'),
    (select count(*) from public.partner_responses r),
    (select count(*) from billing.subscriptions s where s.status in ('trialing', 'active', 'past_due'));
end;
$$;

revoke all on function public.admin_platform_counts() from public, anon, authenticated, service_role;
grant execute on function public.admin_platform_counts() to authenticated;

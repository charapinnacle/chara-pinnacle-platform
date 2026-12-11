-- The first vacancies of an employer are free: free_employer allows 3 vacancies (before: none), and the allowance is
-- given once. A first publish on the free plan counts every vacancy the organisation has ever published, so closing or
-- deleting one does not give a new free vacancy; reopening one of them, and every publish on a paid plan, counts the
-- open vacancies as before. As every limit, it applies once entitlements_enforced is on or the organisation has had a
-- subscription (private.free_plan_restricted). The seed supabase/seeds/ref/plans.sql holds the new value for a rebuilt
-- database.
update billing.plan_limits set limit_value = 3
where plan_code = 'free_employer' and limit_key = 'active_jobs' and limit_value = 0;

-- How many vacancies an organisation has ever published. The rows of public.jobs cannot say: an owner may delete a
-- vacancy for good (policy jobs_delete_owner). Written by the limit trigger only, on every first publish and on every
-- plan, so the number is right when an organisation comes to the free plan later.
create table private.published_job_counts (
  organization_id uuid primary key references public.organizations (id) on delete cascade,
  published integer not null check (published > 0)
);

comment on table private.published_job_counts is
  'Vacancies ever published per organisation (private.jobs_enforce_limits); the free plan gives its vacancies once.';

alter table private.published_job_counts enable row level security;
alter table private.published_job_counts force row level security;
revoke all on table private.published_job_counts from public, anon, authenticated, service_role;

insert into private.published_job_counts (organization_id, published)
select j.organization_id, count(*) from public.jobs j where j.status <> 'draft' group by j.organization_id;

-- private.jobs_enforce_limits of 20261018100000_plan_limits.sql with the allowance in front. A vacancy has been
-- published when it is no longer a draft: no change of status leads back to Draft. The published number is the larger
-- of the counter and the rows that are no longer drafts, so a vacancy the database owner wrote in another status counts
-- too. The refusal has a detail of its own, published_jobs, because the way out differs: pausing or closing another
-- vacancy makes no room, only a paid plan does. A free plan that allows no vacancy at all (the partner plans) is
-- refused by the open count as before.
create or replace function private.jobs_enforce_limits() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_allowance integer;
begin
  if tg_op = 'UPDATE' and old.status = 'open' then
    return new;
  end if;

  perform 1 from public.organizations o where o.id = new.organization_id for no key update;
  if tg_op = 'INSERT' or old.status = 'draft' then
    if private.free_plan_restricted(new.organization_id) then
      v_allowance := private.org_limit(new.organization_id, 'active_jobs');
      if v_allowance > 0 and v_allowance <= greatest(
        (select c.published from private.published_job_counts c where c.organization_id = new.organization_id),
        (select count(*) from public.jobs j
         where j.organization_id = new.organization_id and j.status <> 'draft' and j.id <> new.id)
      ) then
        raise exception 'CHARA_LIMIT_REACHED' using detail = 'published_jobs', errcode = 'P0001';
      end if;
    end if;
    insert into private.published_job_counts as c (organization_id, published) values (new.organization_id, 1)
    on conflict (organization_id) do update set published = c.published + 1;
  end if;
  perform private.assert_within_limit(
    new.organization_id, 'active_jobs',
    (select count(*)::integer from public.jobs j
     where j.organization_id = new.organization_id and j.status = 'open' and j.deleted_at is null and j.id <> new.id)
  );
  return new;
end;
$$;

revoke all on function private.jobs_enforce_limits() from public, anon, authenticated, service_role;

-- The number of vacancies an employer publishes without a paid plan, for the pricing page. The free plan is not
-- public, so a visitor cannot read its limit row.
create function public.free_vacancy_allowance() returns integer
language sql
stable
security definer
set search_path = ''
as $$ select limit_value from billing.plan_limits where plan_code = 'free_employer' and limit_key = 'active_jobs' $$;

revoke all on function public.free_vacancy_allowance() from public, anon, authenticated, service_role;
grant execute on function public.free_vacancy_allowance() to anon, authenticated;

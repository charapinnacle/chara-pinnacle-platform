begin;
select plan(5);

\ir organizations_fixture.inc

-- The notification kinds about vacancies (20270312100000_employer_only_notification_kinds.sql): an employer is offered
-- New applications and Vacancy hidden by moderation; a recruitment or staffing company is not, and cannot set them.

create function pg_temp.new_org(p_owner uuid, p_type public.organization_type) returns uuid
language plpgsql as $$
declare
  v_id uuid := gen_random_uuid();
begin
  insert into public.organizations (id, type, slug, legal_name, display_name, based_in_country)
  values (v_id, p_type, 'org-' || left(v_id::text, 8), 'Org ' || left(v_id::text, 8) || ' Inc.', 'Org ' || left(v_id::text, 8), 'PH');
  insert into public.organization_members (organization_id, user_id, role, accepted_at) values (v_id, p_owner, 'owner', now());
  return v_id;
end;
$$;

-- The vacancy kinds the user is offered, comma separated.
create function pg_temp.vacancy_kinds(p_user uuid) returns text
language sql as $$
  select pg_temp.val_as(p_user, 'aal1',
    $q$select coalesce(string_agg(kind, ',' order by kind), '') from public.notification_kind_catalogue()
       where kind in ('application_received', 'vacancy_hidden')$q$)
$$;

\set rp1 '00000000-0000-0000-0000-000000234001'
\set sp2 '00000000-0000-0000-0000-000000234002'
\set em1 '00000000-0000-0000-0000-000000234003'

select pg_temp.new_user(id) from unnest(array[:'rp1', :'sp2', :'em1']::uuid[]) id;
update public.profiles set account_kind = intended_account_kind where id in (:'rp1', :'sp2', :'em1');
select pg_temp.new_org(:'rp1', 'recruitment_company');
select pg_temp.new_org(:'sp2', 'staffing_company');
select pg_temp.new_org(:'em1', 'employer');
update private.settings set value = 'true' where key = 'release_partner_directories';

select is(pg_temp.vacancy_kinds(:'em1'), 'application_received,vacancy_hidden', 'an employer is offered both vacancy kinds');
select is(pg_temp.vacancy_kinds(:'rp1'), '', 'a recruitment company is offered neither');
select is(pg_temp.vacancy_kinds(:'sp2'), '', 'a staffing company is offered neither');
select is(
  pg_temp.call_as(:'rp1', 'authenticated', $$select public.set_notification_preferences('{"application_received": false}'::jsonb)$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|p_kinds', 'a recruitment company cannot set New applications'
);
select is(
  pg_temp.call_as(:'em1', 'authenticated', $$select public.set_notification_preferences('{"application_received": false}'::jsonb)$$, 'aal1'),
  'ok', 'an employer still can'
);

select * from finish();
rollback;

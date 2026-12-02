begin;
select plan(8);

\ir organizations_fixture.inc

select is(pg_temp.call_as(:'own1', 'authenticated',
  $$select set_config('t.a', (public.create_organization('employer', 'Acme Bau GmbH', 'Acme Bau', 'DE', 'F'))->>'organization_id', true)$$, 'aal1'), 'ok', 'setup call succeeds');
insert into public.organization_members (organization_id, user_id, role, accepted_at)
values (current_setting('t.a')::uuid, :'adm', 'admin', now()), (current_setting('t.a')::uuid, :'mem', 'member', now());

select is(pg_temp.call_as(:'own1', 'authenticated', $$select public.set_organization_city(current_setting('t.a')::uuid, '  Hamburg ')$$),
  'ok', 'an owner at aal2 sets the city');
select is((select based_in_city from public.organizations where id = current_setting('t.a')::uuid), 'Hamburg', 'the city is stored trimmed');
select is(
  (select count(*) from audit.log where action = 'organization.updated' and entity_id = current_setting('t.a')
     and metadata -> 'changed_fields' = '["based_in_city"]'::jsonb),
  1::bigint, 'the change is audited'
);
select is(pg_temp.call_as(:'mem', 'authenticated', $$select public.set_organization_city(current_setting('t.a')::uuid, 'Bremen')$$),
  'P0001|CHARA_FORBIDDEN|', 'a plain member cannot set it');
select is(pg_temp.call_as(:'adm', 'authenticated', $$select public.set_organization_city(current_setting('t.a')::uuid, repeat('x', 101))$$),
  'P0001|CHARA_INVALID_INPUT|city', 'a city over 100 characters is refused');
select is(pg_temp.call_as(:'adm', 'authenticated', $$select public.set_organization_city(current_setting('t.a')::uuid, '')$$),
  'ok', 'an admin clears it');
select is((select based_in_city from public.organizations where id = current_setting('t.a')::uuid), null, 'an empty city is stored as none');

select * from finish();
rollback;

begin;
select plan(5);

\ir apply_fixture.inc

-- The worker sets the city on the own passport, the application's snapshot carries it to the employer, and moving the
-- application to an erasure pseudonym removes it.
select is(
  pg_temp.call_as(:'wa', 'authenticated', $$update public.worker_profiles set current_city = 'Lagos' where user_id = auth.uid()$$, 'aal1'),
  'ok', 'a worker sets the own city'
);
select ok(
  pg_temp.call_as(:'wa', 'authenticated', format($$update public.worker_profiles set current_city = %L where user_id = auth.uid()$$, repeat('x', 101)), 'aal1')
    like '23514|%',
  'a city over 100 characters is refused'
);
select is(private.profile_snapshot(:'wa') ->> 'current_city', 'Lagos', 'the snapshot carries the city');

select pg_temp.apply_as(:'wa', pg_temp.open_job('City vacancy')) as applied \gset
select current_setting('t.app') as app \gset
select is((select profile_snapshot ->> 'current_city' from public.job_applications where id = :'app'), 'Lagos',
  'the employer receives the city with the application');

update public.job_applications set worker_user_id = :'wb' where id = :'app';
select is((select profile_snapshot ? 'current_city' from public.job_applications where id = :'app'), false,
  'erasure removes the city from the application');

select * from finish();
rollback;

begin;
select plan(7);

\ir passport_fixture.inc

-- Education on the passport: the owner's own rows only, normalised and checked like training, and part of the full profile.
select is(pg_temp.call_as(:'wa', 'authenticated',
  $$select public.create_worker_passport('Amina', 'Okafor', 'NG', 'en')$$, 'aal1'), 'ok', 'setup call succeeds');
select is(pg_temp.call_as(:'wb', 'authenticated',
  $$select public.create_worker_passport('Bruno', 'Silva', 'PH', 'en')$$, 'aal1'), 'ok', 'setup call succeeds');

select is(
  pg_temp.call_as(:'wa', 'authenticated', $$insert into public.worker_education (worker_user_id, institution, qualification, field_of_study, start_year, end_year)
    values (auth.uid(), 'University of Lagos', 'BSc', ' ', 2015, 2019)$$, 'aal1'),
  'ok', 'a worker adds education to the own passport');
select is(
  (select format('%s|%s|%s', institution, qualification, field_of_study is null) from public.worker_education where worker_user_id = :'wa'),
  'University of Lagos|BSc|t', 'an empty field of study is stored as none');
select ok(
  pg_temp.call_as(:'wa', 'authenticated', $$insert into public.worker_education (worker_user_id, institution, qualification, start_year, end_year)
    values (auth.uid(), 'Polytechnic', 'Diploma', 2020, 2018)$$, 'aal1') like '23514|%',
  'an end year before the start year is refused');
select is(
  pg_temp.call_as(:'wb', 'authenticated', $$insert into public.worker_education (worker_user_id, institution, qualification)
    values ((select user_id from public.worker_profiles where first_name = 'Amina'), 'Fake', 'Fake')$$, 'aal1'),
  '42501|new row violates row-level security policy for table "worker_education"|', 'nobody adds education to another passport');
select is(pg_temp.affected_as(:'wb', 'authenticated', 'update public.worker_education set qualification = ''MSc'''), 0::bigint,
  'another worker changes none of it');

select * from finish();
rollback;

begin;
select plan(9);

\ir search_fixture.inc

-- D93: five public vacancies in Iceland (four in Reykjavik, one of them spelled with its accent and in another
-- occupation, and one in Akureyri) and three that are not public.
select count(pg_temp.seed_job('{"country_code": "IS", "city": "Reykjavik"}'::jsonb || o.over)) as seeded
from (values
  ('{"title": "Seed welder one", "status": "open"}'::jsonb),
  ('{"title": "Seed welder two", "status": "open"}'),
  ('{"title": "Seed welder three", "status": "open"}'),
  ('{"title": "Seed nurse", "status": "open", "city": "Reykjavík", "occupation_id": "2221"}'),
  ('{"title": "Seed welder north", "status": "open", "city": "Akureyri"}'),
  ('{"title": "Seed draft welder", "status": "draft"}'),
  ('{"title": "Seed hidden welder", "status": "open", "moderation_state": "hidden"}'),
  ('{"title": "Seed deleted welder", "status": "open", "deleted_at": "2026-04-01T00:00:00Z"}')
) o (over) \gset

-- list_job_search_pages as p_role with the named arguments p_args; the entries as 'occupation|city|jobs' in the order
-- of the answer ('-' where an entry names none).
create function pg_temp.pages_as(p_role text, p_args text default '') returns text
language plpgsql as $$
declare
  v_result text;
begin
  execute format('set local role %I', p_role);
  execute format(
    $q$select coalesce(string_agg(concat_ws('|', coalesce(e.entry ->> 'occupation', '-'), coalesce(e.entry ->> 'city', '-'), e.entry ->> 'jobs'), ',' order by e.o), '')
       from jsonb_array_elements(public.list_job_search_pages(%s)) with ordinality as e (entry, o)$q$,
    p_args
  ) into v_result;
  reset role;
  return v_result;
end;
$$;

select is(
  pg_temp.pages_as('anon', $$p_country => 'IS'$$),
  '-|-|5,7212|-|4,-|Reykjavik|4,7212|Reykjavik|3,2221|-|1,-|Akureyri|1,7212|Akureyri|1,2221|Reykjavík|1',
  'the country, its cities and each occupation in both are counted over the public vacancies only, the most vacancies first; a city is one city whatever its case and accents, under the spelling most vacancies use'
);
select is(
  pg_temp.pages_as('anon', $$p_min_jobs => 3, p_country => 'IS'$$),
  '-|-|5,7212|-|4,-|Reykjavik|4,7212|Reykjavik|3',
  'p_min_jobs keeps the entries with at least that many vacancies'
);
select is(
  pg_temp.pages_as('anon', $$p_min_jobs => 0, p_country => 'IS'$$),
  pg_temp.pages_as('anon', $$p_country => 'IS'$$),
  'a minimum below 1 is 1'
);
select is(
  pg_temp.pages_as('authenticated', $$p_country => 'IS'$$),
  pg_temp.pages_as('anon', $$p_country => 'IS'$$),
  'a signed-in caller reads the same'
);
select is(pg_temp.pages_as('anon', $$p_country => 'ZZ'$$), '', 'a country without a public vacancy has no entry');
select is(
  (select count(*)::int from jsonb_array_elements(public.list_job_search_pages(6)) e where e ->> 'country' = 'IS'),
  0, 'without p_country every country is read, and the minimum still applies'
);
select is(
  (select count(*)::int from jsonb_array_elements(public.list_job_search_pages(5)) e where e ->> 'country' = 'IS'),
  1, 'the country entry is listed at its own count'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(public.list_job_search_pages(1, 'IS') -> 0) k),
  array['city', 'country', 'jobs', 'occupation'],
  'an entry holds the occupation, the country, the city and the number of vacancies, nothing else'
);
select is(
  (select array_agg(r order by r) from unnest(array['anon', 'authenticated', 'service_role']) r
   where has_function_privilege(r, 'public.list_job_search_pages(integer, text)', 'execute')),
  array['anon', 'authenticated'],
  'anon and authenticated may call it'
);

select * from finish();
rollback;

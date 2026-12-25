begin;
select plan(11);

\ir status_fixture.inc

-- Occupations in the admin console: rename and search words.

create function pg_temp.admin(p_sql text, p_user uuid default '00000000-0000-0000-0000-00000000a021', p_aal text default 'aal2') returns text
language sql as $$ select pg_temp.call_as(p_user, 'authenticated', p_sql, p_aal) $$;

-- Who may call ---------------------------------------------------------------------------------------------------------
create temp table callers (label text primary key, uid uuid, aal text, expected text);
insert into callers values
  ('admin at aal1', :'st_admin', 'aal1', 'P0001|CHARA_FORBIDDEN|aal2_required'),
  ('trust and safety', :'st_trust', 'aal2', 'P0001|CHARA_FORBIDDEN|'),
  ('organisation owner', :'own1', 'aal2', 'P0001|CHARA_FORBIDDEN|'),
  ('candidate', :'wa', 'aal2', 'P0001|CHARA_FORBIDDEN|');
select is_empty(
  $$select c.label from callers c
    where pg_temp.admin($q$select public.admin_save_occupation('2512', 'Software developers', array['devops'])$q$, c.uid, c.aal) <> c.expected$$,
  'aal1 gets aal2_required; Trust & Safety, an owner and a candidate get CHARA_FORBIDDEN'
);
select ok(
  pg_temp.call_as(null, 'anon', $$select public.admin_save_occupation('2512', 'Software developers', '{}')$$) ~ '^42501\|permission denied for function',
  'the anonymous caller lacks EXECUTE'
);
select is(
  (select has_function_privilege('anon', p.oid, 'execute') || ':' || has_function_privilege('authenticated', p.oid, 'execute') || ':'
     || has_function_privilege('service_role', p.oid, 'execute') || ':' || p.prosecdef || ':' || array_to_string(p.proconfig, ' ')
   from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname = 'admin_save_occupation'),
  'false:true:false:true:search_path=""',
  'a definer function with an empty search path, executable by authenticated only'
);
select is((select count(*)::integer from audit.log where entity_type = 'occupation'), 0, 'no refused call wrote an audit row');

-- Edit an occupation --------------------------------------------------------------------------------------------------
select is(
  pg_temp.val_as(:'st_admin', 'aal2', $$select public.admin_save_occupation('2512', ' Software and DevOps developers ', array[' DevOps ', '', 'devops', 'backend'])$$),
  '2512', 'the administrator renames 2512 and sets its search words'
);
select is(
  (select label || '|' || array_to_string(synonyms, ',') from public.occupations where code = '2512'),
  'Software and DevOps developers|DevOps,backend',
  'the name is trimmed and the words are trimmed, without empty ones, each once whatever its case, in the order given'
);
select is(
  (select concat_ws('|', count(*), max(actor_id::text), max(metadata #>> '{before,name}'), max(metadata #>> '{after,name}'),
     max(metadata #>> '{after,synonyms}'))
   from audit.log where action = 'occupation.updated' and entity_id = '2512'),
  '1|' || :'st_admin' || '|Software developers|Software and DevOps developers|["DevOps", "backend"]',
  'one audit row names the administrator and the name and words before and after'
);
select is(
  pg_temp.val_as(:'st_admin', 'aal2', $$select public.admin_save_occupation('2512', 'Software and DevOps developers', array['DevOps', 'backend'])$$)
    || ':' || (select count(*) from audit.log where action = 'occupation.updated'),
  '2512:1', 'saving the same values again succeeds and writes no second audit row'
);

-- Refusals ------------------------------------------------------------------------------------------------------------
select is(pg_temp.admin($$select public.admin_save_occupation('2512', ' a ', '{}')$$), 'P0001|CHARA_INVALID_INPUT|name', 'a name under 2 characters is refused');
select is(
  pg_temp.admin($$select public.admin_save_occupation('2512', 'Developers', array[repeat('w', 61)])$$),
  'P0001|CHARA_INVALID_INPUT|synonyms', 'a search word over 60 characters is refused'
);
select is(
  pg_temp.admin($$select public.admin_save_occupation('2512', 'WEB AND MULTIMEDIA DEVELOPERS', '{}')$$) || ','
    || pg_temp.admin($$select public.admin_save_occupation('9998', 'Drone pilots', '{}')$$),
  'P0001|CHARA_CONFLICT|name,P0001|CHARA_NOT_FOUND|',
  'the name of another occupation is refused whatever its case, and an unknown code is not created'
);

select * from finish();
rollback;

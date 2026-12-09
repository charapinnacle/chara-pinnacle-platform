begin;
select plan(17);

\ir status_fixture.inc

-- Industries in the admin console: rename, search words, a new industry on a free letter, and what companies named
-- under Other.

create function pg_temp.admin(p_sql text, p_user uuid default '00000000-0000-0000-0000-00000000a021', p_aal text default 'aal2') returns text
language sql as $$ select pg_temp.call_as(p_user, 'authenticated', p_sql, p_aal) $$;

-- Who may call ---------------------------------------------------------------------------------------------------------
create temp table callers (label text primary key, uid uuid, aal text, expected text);
insert into callers values
  ('admin at aal1', :'st_admin', 'aal1', 'P0001|CHARA_FORBIDDEN|aal2_required'),
  ('trust and safety', :'st_trust', 'aal2', 'P0001|CHARA_FORBIDDEN|'),
  ('organisation owner', :'own1', 'aal2', 'P0001|CHARA_FORBIDDEN|'),
  ('candidate', :'wa', 'aal2', 'P0001|CHARA_FORBIDDEN|');
create temp table calls (fn text primary key, sql text not null);
insert into calls values
  ('admin_save_industry', $$select public.admin_save_industry('H', 'Transportation and storage', array['freight'])$$),
  ('admin_list_industry_other', $$select * from public.admin_list_industry_other()$$);
select is_empty(
  $$select c.label, f.fn from callers c cross join calls f where pg_temp.admin(f.sql, c.uid, c.aal) <> c.expected$$,
  'aal1 gets aal2_required; Trust & Safety, an owner and a candidate get CHARA_FORBIDDEN'
);
select is(
  (select count(*)::integer from calls f where pg_temp.call_as(null, 'anon', f.sql) ~ '^42501\|permission denied for function'), 2,
  'the anonymous caller lacks EXECUTE on both functions'
);
select is(
  (select string_agg(p.proname || ':' || has_function_privilege('anon', p.oid, 'execute') || ':'
     || has_function_privilege('authenticated', p.oid, 'execute') || ':' || has_function_privilege('service_role', p.oid, 'execute')
     || ':' || p.prosecdef || ':' || coalesce(array_to_string(p.proconfig, ' '), ''), ',' order by p.proname)
   from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname in ('admin_save_industry', 'admin_list_industry_other')),
  'admin_list_industry_other:false:true:false:true:search_path="",admin_save_industry:false:true:false:true:search_path=""',
  'both are definer functions with an empty search path, executable by authenticated only'
);
select is(
  (select count(*)::integer from audit.log where entity_type = 'industry'), 0, 'no refused call wrote an audit row'
);

-- Edit an industry ----------------------------------------------------------------------------------------------------
select is(
  pg_temp.val_as(:'st_admin', 'aal2', $$select public.admin_save_industry('h', ' Transport and logistics ', array[' freight ', '', 'Freight', 'courier'])$$),
  'H', 'the administrator renames H and sets its search words'
);
select is(
  (select name || '|' || array_to_string(synonyms, ',') from public.industries where code = 'H'),
  'Transport and logistics|freight,courier',
  'the name is trimmed and the words are trimmed, without empty ones, each once whatever its case, in the order given'
);
select is(
  (select concat_ws('|', count(*), max(actor_id::text), max(metadata #>> '{before,name}'), max(metadata #>> '{after,name}'),
     max(metadata #>> '{after,synonyms}'))
   from audit.log where action = 'industry.updated' and entity_id = 'H'),
  '1|' || :'st_admin' || '|Transportation and storage|Transport and logistics|["freight", "courier"]',
  'one audit row names the administrator and the name and words before and after'
);
select is(
  pg_temp.val_as(:'st_admin', 'aal2', $$select public.admin_save_industry('H', 'Transport and logistics', array['freight', 'courier'])$$),
  'H', 'saving the same values again succeeds'
);
select is((select count(*)::integer from audit.log where action = 'industry.updated'), 1, 'and writes no second audit row');

-- Refusals ------------------------------------------------------------------------------------------------------------
select is(pg_temp.admin($$select public.admin_save_industry('H', ' a ', '{}')$$), 'P0001|CHARA_INVALID_INPUT|name', 'a name under 2 characters is refused');
select is(
  pg_temp.admin($$select public.admin_save_industry('H', 'Transport', array[repeat('w', 61)])$$),
  'P0001|CHARA_INVALID_INPUT|synonyms', 'a search word over 60 characters is refused'
);
select is(
  pg_temp.admin($$select public.admin_save_industry('H', 'construction', '{}')$$),
  'P0001|CHARA_CONFLICT|name', 'the name of another industry is refused whatever its case'
);
select is(pg_temp.admin($$select public.admin_save_industry('V', 'Space', '{}')$$), 'P0001|CHARA_NOT_FOUND|', 'an unknown code is not created by an edit');

-- Add industries ------------------------------------------------------------------------------------------------------
select is(
  (select string_agg(c, ',' order by c) from (
     select pg_temp.val_as(:'st_admin', 'aal2', format($$select public.admin_save_industry('', %L, array['new'])$$, n)) as c
     from unnest(array['Industry one', 'Industry two', 'Industry three', 'Industry four']) n
   ) t),
  'V,W,X,Y', 'four new industries take the free letters V, W, X and Y'
);
select is(
  pg_temp.admin($$select public.admin_save_industry(null, 'Industry five', '{}')$$),
  'P0001|CHARA_LIMIT_REACHED|industries', 'a fifth is refused: there is no free letter'
);
select is((select count(*)::integer from audit.log where action = 'industry.created'), 4, 'each new industry is audited');

-- What companies named under Other -------------------------------------------------------------------------------------
update public.organizations set industry_code = 'Z', industry_other = 'Drone inspection'
where id = (select m.organization_id from public.organization_members m where m.user_id = :'own1' and m.role = 'owner' limit 1);
select is(
  pg_temp.val_as(:'st_admin', 'aal2', $$select string_agg(name || ':' || companies, ',') from public.admin_list_industry_other()$$),
  'Drone inspection:1', 'the administrator reads what companies named under Other, with how many'
);

select * from finish();
rollback;

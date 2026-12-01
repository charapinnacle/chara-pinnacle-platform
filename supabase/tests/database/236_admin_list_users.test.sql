begin;
select plan(5);

\ir status_fixture.inc

-- The list of all users of the console (20270314100000_admin_list_users.sql): newest first, in keyset pages, with the
-- organisations of each account, and never a candidate's name (FR-F1 AC3).

create function pg_temp.rows_as(p_user uuid, p_sql text) returns jsonb
language plpgsql as $$
declare
  v_result jsonb;
  v_state text;
  v_message text;
  v_detail text;
begin
  perform set_config('request.jwt.claims', json_build_object('sub', p_user, 'role', 'authenticated', 'aal', 'aal2')::text, true);
  set local role authenticated;
  begin
    execute format('select coalesce(jsonb_agg(to_jsonb(s)), ''[]'') from (%s) s', p_sql) into v_result;
  exception when others then
    get stacked diagnostics v_state = returned_sqlstate, v_message = message_text, v_detail = pg_exception_detail;
    v_result := to_jsonb(format('%s|%s|%s', v_state, v_message, coalesce(v_detail, '')));
  end;
  reset role;
  perform set_config('request.jwt.claims', '', true);
  return v_result;
end;
$$;

-- Three accounts created one after the other, the newest last.
insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data, created_at)
select ('00000000-0000-0000-0000-0000002360' || lpad(n::text, 2, '0'))::uuid, 'list' || n || '@list.test', now(),
       '{"intended_account_kind": "worker"}', now() + (n || ' minutes')::interval
from generate_series(1, 3) n;
update public.profiles p set created_at = u.created_at from auth.users u where u.id = p.id and u.email like 'list%@list.test';

select is(
  (select jsonb_agg(r ->> 'email') from jsonb_array_elements(pg_temp.rows_as(:'st_admin', $$select * from public.admin_list_users(2)$$)) r),
  '["list3@list.test", "list2@list.test"]'::jsonb,
  'the newest accounts come first, a page at a time'
);
select is(
  (select jsonb_agg(r ->> 'email') from jsonb_array_elements(pg_temp.rows_as(:'st_trust', format(
     $$select * from public.admin_list_users(1, %L, %L)$$,
     (select created_at from public.profiles where id = '00000000-0000-0000-0000-000000236002'),
     '00000000-0000-0000-0000-000000236002'))) r),
  '["list1@list.test"]'::jsonb,
  'the next page continues after the last row, for the Trust & Safety Administrator too'
);
select ok(
  (select r ->> 'organizations' from jsonb_array_elements(pg_temp.rows_as(:'st_admin', $$select * from public.admin_list_users(100)$$)) r
   where (r ->> 'id')::uuid = :'own1') ~ '\(employer\)',
  'an account shows the organisations it belongs to, with their type'
);
select is(
  (select count(*) from jsonb_array_elements(pg_temp.rows_as(:'st_admin', $$select * from public.admin_list_users(100)$$)) r
   where r::text ~* 'Amina|Okafor|first_name|headline'),
  0::bigint, 'FR-F1 AC3: no row holds a candidate''s name'
);
select is(
  pg_temp.rows_as(:'own1', $$select * from public.admin_list_users()$$), '"P0001|CHARA_FORBIDDEN|"'::jsonb,
  'a company user is refused'
);

select * from finish();
rollback;

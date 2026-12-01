begin;
select plan(5);

\ir organizations_fixture.inc

-- A person's own display name (20270316100000_set_display_name.sql).

select is(
  pg_temp.call_as(:'own1', 'authenticated', $$select public.set_display_name('  Petra Bau  ')$$, 'aal1'), 'ok',
  'a person sets their name'
);
select is((select display_name from public.profiles where id = :'own1'), 'Petra Bau', 'trimmed');
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_display_name(%L)$$, repeat('a', 101)), 'aal1'),
  'P0001|CHARA_INVALID_INPUT|name', 'a name over 100 characters is refused'
);
select is(pg_temp.call_as(:'own1', 'authenticated', $$select public.set_display_name('   ')$$, 'aal1'), 'ok', 'a blank name');
select is((select display_name from public.profiles where id = :'own1'), null, 'clears it');

select * from finish();
rollback;

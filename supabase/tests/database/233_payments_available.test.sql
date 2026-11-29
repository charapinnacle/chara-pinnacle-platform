begin;
select plan(6);

\ir status_fixture.inc

-- The online payments switch (20270311100000_payments_available.sql): off for a new environment until the payment
-- provider is set up, read by everyone through get_public_settings, changed only through the settings editor by a
-- Platform Administrator at aal2, and audited.

create function pg_temp.admin(p_sql text, p_user uuid default '00000000-0000-0000-0000-00000000a021', p_aal text default 'aal2') returns text
language sql as $$ select pg_temp.call_as(p_user, 'authenticated', p_sql, p_aal) $$;

select is(
  (select value from private.settings where key = 'payments_available'), 'false'::jsonb, 'payments are off by default'
);
select is(
  (select value_type || ':' || coalesce(release_feature, 'none') from private.setting_rules where key = 'payments_available'),
  'boolean:none', 'the settings editor holds the switch as a boolean that needs no legal document'
);

set local role anon;
select is(
  (select value from public.get_public_settings() where key = 'payments_available'), 'false',
  'an anonymous visitor reads the switch, so the billing, checkout and boost pages can say payments are not available'
);
reset role;

select is(
  pg_temp.admin($$select public.admin_set_setting('payments_available', 'true', 'Stripe secrets are set')$$, :'st_trust'),
  'P0001|CHARA_FORBIDDEN|', 'a Trust & Safety Administrator cannot turn payments on'
);
select is(
  pg_temp.admin($$select public.admin_set_setting('payments_available', 'true', 'Stripe secrets are set')$$),
  'ok', 'a Platform Administrator at aal2 turns payments on'
);
select is(
  (select (select value #>> '{}' from private.settings where key = 'payments_available')
     || '|' || (select count(*) from audit.log where action = 'setting.changed' and entity_id = 'payments_available')),
  'true|1', 'the switch is on and the change is audited'
);

select * from finish();
rollback;

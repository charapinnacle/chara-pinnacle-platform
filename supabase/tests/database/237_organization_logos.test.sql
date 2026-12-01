begin;
select plan(16);

\ir status_fixture.inc

-- Company logos (20270315100000_organization_logos.sql): an owner or admin reserves a name, the file is accepted in
-- Storage only at that name, the confirmation makes it the logo and is audited, everyone reads the logos of visible
-- organisations, and removing it is audited too. Acme (t.a): owner own1, admin adm, member mem.

select current_setting('t.a') as org \gset
select slug as org_slug from public.organizations where id = current_setting('t.a')::uuid \gset

-- An object written as p_user, as Storage writes it for a signed upload: 'ok' or 'sqlstate|message|detail'.
create function pg_temp.put_as(p_user uuid, p_name text) returns text
language sql as $$
  select pg_temp.call_as(p_user, 'authenticated',
    format($f$insert into storage.objects (bucket_id, name, owner_id) values ('organization-logos', %L, %L)$f$, p_name, p_user))
$$;

select is(
  pg_temp.call_as(:'mem', 'authenticated', format($$select public.start_organization_logo_upload(%L, 'image/png')$$, :'org')),
  'P0001|CHARA_FORBIDDEN|', 'a member cannot upload a logo'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.start_organization_logo_upload(%L, 'image/svg+xml')$$, :'org')),
  'P0001|CHARA_INVALID_INPUT|mime', 'an SVG file is refused'
);
select pg_temp.val_as(:'adm', 'aal2', format($$select public.start_organization_logo_upload(%L, 'image/png')$$, :'org')) as reserved \gset
select ok(:'reserved' ~ ('^' || :'org' || '/[0-9a-f-]{36}\.png$'), 'an admin reserves a name in the organisation''s folder');

select is(
  pg_temp.call_as(:'adm', 'authenticated', format($$select public.set_organization_logo(%L)$$, :'org')),
  'P0001|CHARA_INVALID_INPUT|logo_missing', 'nothing is confirmed before the file is in Storage'
);
select alike(
  pg_temp.put_as(:'adm', :'org' || '/00000000-0000-0000-0000-000000000000.png'), '42501|%',
  'Storage refuses a file at a name that was not reserved'
);
select alike(pg_temp.put_as(:'mem', :'reserved'), '42501|%', 'and a member''s file at the reserved name');
select is(pg_temp.put_as(:'adm', :'reserved'), 'ok', 'the admin''s file at the reserved name is accepted');

select coalesce(max(id), 0) as base from audit.log \gset
select is(
  pg_temp.call_as(:'adm', 'authenticated', format($$select public.set_organization_logo(%L)$$, :'org')), 'ok',
  'the admin confirms the logo'
);
select is(
  (select logo_path || '|' || coalesce(logo_pending_path, '-') from public.organizations where id = :'org'::uuid),
  :'reserved' || '|-', 'the file is the logo and nothing is pending'
);
select is(
  (select action || '|' || (metadata ->> 'after') from audit.log where id > :base and entity_id = :'org'),
  'organization.logo_changed|' || :'reserved', 'the change is audited'
);

select is(
  pg_temp.call_as(null, 'anon', format($$select logo_path from public.organization_logos(array[%L]::uuid[])$$, :'org')), 'ok',
  'a visitor reads the logos'
);
set local role anon;
select is((select logo_path from public.organization_logos(array[:'org']::uuid[])), :'reserved', 'of a visible organisation');
select is(public.organization_logo(:'org_slug'), :'reserved', 'and by its address');
reset role;
-- A staffing company with a logo, which moderation then hides.
with o as (
  insert into public.organizations (id, type, slug, legal_name, display_name, based_in_country)
  values ('00000000-0000-0000-0000-000000237001', 'staffing_company', 'logo-staffing', 'Logo Staffing Ltd', 'Logo Staffing', 'DE')
  returning id)
insert into public.organization_members (organization_id, user_id, role, accepted_at) select id, :'own2', 'owner', now() from o;
update public.organizations
set logo_path = '00000000-0000-0000-0000-000000237001/00000000-0000-0000-0000-000000000001.webp', moderation_state = 'hidden'
where id = '00000000-0000-0000-0000-000000237001';
set local role anon;
select is(
  (select count(*) from public.organization_logos(array['00000000-0000-0000-0000-000000237001']::uuid[])), 0::bigint,
  'and not of a partner moderation hid'
);
select is(public.organization_logo('logo-staffing'), null, 'not by its address either');
reset role;

select pg_temp.val_as(:'own1', 'aal2', format($$select public.remove_organization_logo(%L)$$, :'org')) as removed \gset
select is(
  :'removed' || '|' || coalesce((select logo_path from public.organizations where id = :'org'::uuid), 'none'),
  :'reserved' || '|none', 'the owner removes the logo, and is told which file to delete'
);

select * from finish();
rollback;

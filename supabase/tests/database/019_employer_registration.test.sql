begin;
select plan(80);

\ir organizations_fixture.inc

-- FR-A2: the organization created at employer registration, its legal-entity identifier and the duplicate warning.

select pg_temp.new_user('00000000-0000-0000-0000-00000000a020', 'company', 'third@example.test');
update public.profiles set account_kind = intended_account_kind where id = '00000000-0000-0000-0000-00000000a020';
\set third '00000000-0000-0000-0000-00000000a020'

update private.settings set value = '30' where key = 'organizations_per_user_max';

-- Structure, grants and indexes
select hasnt_function('public', 'create_organization',
  array['organization_type', 'text', 'text', 'text', 'text'], 'the five-argument create_organization is gone');
select ok(
  (select bool_and(prosecdef and proconfig = array['search_path=""'])
   from pg_proc where oid in (
     'public.create_organization(public.organization_type, text, text, text, text, text, text, text, text, text)'::regprocedure,
     'public.set_legal_entity_identifier(uuid, text, text)'::regprocedure))
  and has_function_privilege('authenticated', 'public.create_organization(public.organization_type, text, text, text, text, text, text, text, text, text)', 'execute')
  and has_function_privilege('authenticated', 'public.set_legal_entity_identifier(uuid, text, text)', 'execute')
  and not has_function_privilege('anon', 'public.create_organization(public.organization_type, text, text, text, text, text, text, text, text, text)', 'execute')
  and not has_function_privilege('anon', 'public.set_legal_entity_identifier(uuid, text, text)', 'execute')
  and not has_function_privilege('service_role', 'public.create_organization(public.organization_type, text, text, text, text, text, text, text, text, text)', 'execute')
  and not has_function_privilege('service_role', 'public.set_legal_entity_identifier(uuid, text, text)', 'execute'),
  'both RPCs are security definer with an empty search_path and run for authenticated only'
);
select ok(
  not has_function_privilege('authenticated', 'private.legal_entity_identifier(text, text)', 'execute')
  and not has_function_privilege('authenticated', 'private.legal_entity_trial_used(text)', 'execute')
  and not has_function_privilege('authenticated', 'private.legal_entity_locked(uuid)', 'execute')
  and not has_function_privilege('authenticated', 'private.legal_name_key(text)', 'execute'),
  'the helpers are not callable through the API'
);
select ok(
  exists (select 1 from pg_indexes where tablename = 'organizations' and indexdef like '%private.legal_name_key(legal_name)%'),
  'the legal name key that the duplicate check reads is indexed'
);
select is(
  (select count(*) from information_schema.table_constraints
   where table_schema = 'public' and table_name = 'organizations' and constraint_name = 'organizations_industry_code_fkey'),
  1::bigint, 'the industry is a foreign key to the reference list'
);

-- Registration: organization X with no identifier yet
select is(
  pg_temp.call_as(:'own1', 'authenticated',
    $$select set_config('t.x', public.create_organization('employer', 'Acme Bau GmbH', 'Acme Bau', 'DE', 'F', 'https://acme-bau.example')::text, true)$$,
    'aal1'),
  'ok', 'an employer user at aal1 registers an organization with an industry'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(current_setting('t.x')::jsonb) k),
  array['duplicate_legal_name', 'organization_id', 'slug'],
  'the result holds the organization id, its slug and the duplicate flag, and no trial information'
);
select is(
  (select format('%s|%s|%s|%s|%s|%s', o.type, o.status, o.based_in_country, o.industry_code, o.legal_entity_identifier is null,
     (select count(*) from public.organization_members m where m.organization_id = o.id and m.role = 'owner' and m.user_id = :'own1'
        and m.accepted_at is not null and m.invited_by is null))
   from public.organizations o where o.id = (current_setting('t.x')::jsonb ->> 'organization_id')::uuid),
  'employer|active|DE|F|t|1', 'the organization is active with its industry and no identifier, with one accepted owner'
);
select is(
  (select format('%s|%s|%s|%s|%s', actor_id, entity_type, entity_id = current_setting('t.x')::jsonb ->> 'organization_id',
     metadata ->> 'duplicate_legal_name', jsonb_typeof(metadata -> 'legal_entity_trial_used'))
   from audit.log where action = 'organization_created' and entity_id = current_setting('t.x')::jsonb ->> 'organization_id'),
  format('%s|organization|t|false|boolean', :'own1'),
  'one organization_created audit row names the actor, the organization, the duplicate flag and a trial flag'
);
select is(
  (select count(*) from audit.log where action = 'organization_created' and entity_id = current_setting('t.x')::jsonb ->> 'organization_id'),
  1::bigint, 'the registration wrote exactly one audit row'
);

-- Atomicity: a failure after the organization row leaves nothing behind
create function public.fail_member_insert() returns trigger language plpgsql as $$ begin raise exception 'forced failure'; end $$;
create trigger fail_member_insert before insert on public.organization_members
  for each row execute function public.fail_member_insert();
select is(
  pg_temp.call_as(:'oth', 'authenticated', $$select public.create_organization('employer', 'Atomic Co', 'Atomic Co', 'DE', 'F')$$, 'aal1'),
  'P0001|forced failure|', 'a failure while the owner membership is written fails the whole call'
);
select is(
  (select count(*) from public.organizations where legal_name = 'Atomic Co')
  || '|' || (select count(*) from public.organization_members where user_id = :'oth')
  || '|' || (select count(*) from audit.log where action = 'organization_created' and actor_id = :'oth'),
  '0|0|0', 'no organization, membership or audit row remains from the failed call'
);
drop trigger fail_member_insert on public.organization_members;
select is(
  pg_temp.call_as(:'oth', 'authenticated', $$select public.create_organization('employer', 'Atomic Co', 'Atomic Co', 'DE', 'F')$$, 'aal1'),
  'ok', 'the same call succeeds once the failure is gone'
);
select is(
  (select count(*) from public.organizations where legal_name = 'Atomic Co')
  || '|' || (select count(*) from public.organization_members where user_id = :'oth' and role = 'owner')
  || '|' || (select count(*) from audit.log where action = 'organization_created' and actor_id = :'oth'),
  '1|1|1', 'the call leaves one organization, one owner membership and one audit row'
);

-- Duplicate legal name warns and never blocks
select is(
  pg_temp.call_as(:'own2', 'authenticated',
    $$select set_config('t.dup', public.create_organization('employer', 'ACME   Bau GmbH', 'Acme Two', 'DE', 'F')::text, true)$$, 'aal1'),
  'ok', 'a second company creates an organization with the same legal name apart from case and spacing'
);
select is(
  (current_setting('t.dup')::jsonb ->> 'duplicate_legal_name') || '|'
  || (select array_agg(k order by k)::text from jsonb_object_keys(current_setting('t.dup')::jsonb) k)
  || '|' || ((current_setting('t.dup')::jsonb ->> 'organization_id') <> (current_setting('t.x')::jsonb ->> 'organization_id')),
  'true|{duplicate_legal_name,organization_id,slug}|true',
  'the result says the name is in use and carries nothing about the other organization'
);
select is(
  (select metadata ->> 'duplicate_legal_name' from audit.log
   where action = 'organization_created' and entity_id = current_setting('t.dup')::jsonb ->> 'organization_id'),
  'true', 'the audit row records the duplicate'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.nodup', public.create_organization('employer', 'Acme Bau AG', 'Acme Bau AG', 'DE', 'F')::text, true)$$, 'aal1'),
  'ok', 'a different legal name is created'
);
select is(current_setting('t.nodup')::jsonb ->> 'duplicate_legal_name', 'false', 'a different legal name is not a duplicate');
select is(
  (select count(*) from public.organizations where private.legal_name_key(legal_name) = 'acme bau gmbh'),
  2::bigint, 'both organizations with the duplicated name exist'
);

-- Identifier normalisation and validation
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.i1', public.create_organization('employer', 'Id Co One', 'Id Co One', 'DE', 'F', null, 'DE 123.456-789', 'vat_number')::text, true)$$, 'aal1'),
  'ok', 'an identifier with spaces, a dot and a hyphen is accepted'
);
select is(
  (select format('%s|%s', legal_entity_identifier, legal_entity_identifier_kind)
   from public.organizations where id = (current_setting('t.i1')::jsonb ->> 'organization_id')::uuid),
  'DE123456789|vat_number', 'it is stored upper case without the separators, with its kind'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.i2', public.create_organization('employer', 'Id Co Two', 'Id Co Two', 'DE', 'F', null, 'ab/12', 'registration_number')::text, true)$$, 'aal1'),
  'ok', 'a short identifier with a slash is accepted at four characters'
);
select is(
  (select legal_entity_identifier from public.organizations where id = (current_setting('t.i2')::jsonb ->> 'organization_id')::uuid),
  'AB12', 'the slash is removed and the letters are upper case'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Three', 'Id Co Three', 'DE', 'F', null, 'x1', 'other')$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier', 'an identifier of two characters is refused'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Four', 'Id Co Four', 'DE', 'F', null, repeat('A', 33), 'other')$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier', 'an identifier of 33 characters is refused'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Five', 'Id Co Five', 'DE', 'F', null, repeat('A', 32), 'other')$$, 'aal1'),
  'ok', 'an identifier of 32 characters is accepted'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Six', 'Id Co Six', 'DE', 'F', null, 'AB#1234', 'other')$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier', 'an identifier with a character other than a letter or digit is refused'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Seven', 'Id Co Seven', 'DE', 'F', null, 'DE123456789', 'passport')$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier_kind', 'the kind passport is refused'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select public.create_organization('employer', 'Id Co Eight', 'Id Co Eight', 'DE', 'F', null, 'DE123456789', null)$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier_kind', 'an identifier without a kind is refused'
);
select is(
  (select count(*) from public.organizations where legal_name in ('Id Co Three', 'Id Co Four', 'Id Co Six', 'Id Co Seven', 'Id Co Eight')),
  0::bigint, 'the refused calls created no organization'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.i3', public.create_organization('employer', 'Id Co Nine', 'Id Co Nine', 'DE', 'F', null, '  ', 'passport')::text, true)$$, 'aal1'),
  'ok', 'an empty identifier is accepted whatever the kind says'
);
select is(
  (select format('%s|%s', legal_entity_identifier is null, legal_entity_identifier_kind is null)
   from public.organizations where id = (current_setting('t.i3')::jsonb ->> 'organization_id')::uuid),
  't|t', 'an empty identifier stores null for both columns'
);
select throws_ok(
  $$insert into public.organizations (type, slug, legal_name, display_name, based_in_country, legal_entity_identifier)
    values ('employer', 'half-set', 'Half Set', 'Half Set', 'DE', 'DE123456789')$$,
  '23514', null, 'an identifier without a kind cannot be stored'
);

-- Wrong caller, wrong type, unknown reference data
select is(
  pg_temp.call_as(:'own2', 'authenticated', $$select public.create_organization('employer', 'Bad Industry', 'Bad Industry', 'DE', 'ZZ')$$, 'aal1'),
  '23503|insert or update on table "organizations" violates foreign key constraint "organizations_industry_code_fkey"|Key (industry_code)=(ZZ) is not present in table "industries".',
  'an unknown industry is refused with a foreign-key violation'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated', $$select public.create_organization('employer', 'No Industry', 'No Industry', 'DE', null)$$, 'aal1'),
  'P0001|CHARA_INVALID_INPUT|industry_code', 'a missing industry is refused'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated', $$select public.create_organization('employer', 'Lower Industry', 'Lower Industry', 'DE', ' f ')$$, 'aal1'),
  'ok', 'the industry code is trimmed and upper-cased'
);
select is(
  (select count(*) from public.organizations where legal_name in ('Bad Industry', 'No Industry')),
  0::bigint, 'the refused industries left no organization behind'
);
select is(
  pg_temp.call_as(:'wkr', 'authenticated', $$select public.create_organization('employer', 'Wk Co', 'Wk Co', 'DE', 'F')$$, 'aal1'),
  'P0001|CHARA_FORBIDDEN|company_account_required', 'a worker is refused'
);
select is(
  pg_temp.call_as(:'sus', 'authenticated', $$select public.create_organization('employer', 'Su Co', 'Su Co', 'DE', 'F')$$, 'aal1'),
  'P0001|CHARA_FORBIDDEN|profile_not_active', 'a suspended user is refused'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated', $$select public.create_organization('recruitment_company', 'Rc Co', 'Rc Co', 'DE', 'F', p_description => 'We recruit welders and electricians from the Philippines for employers in Germany.')$$, 'aal1'),
  'P0001|CHARA_FORBIDDEN|organization_type_not_available', 'a recruitment company is refused in Phase 1'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated', $$select public.create_organization('staffing_company', 'Sc Co', 'Sc Co', 'DE', 'F', p_description => 'We recruit welders and electricians from the Philippines for employers in Germany.')$$, 'aal1'),
  'P0001|CHARA_FORBIDDEN|organization_type_not_available', 'a staffing company is refused in Phase 1'
);

-- No subscription is inserted by registration while the free first month is off (the default)
select ok(
  pg_get_functiondef('public.create_organization(public.organization_type, text, text, text, text, text, text, text, text, text)'::regprocedure)
    !~* 'insert\s+into\s+billing\.',
  'create_organization inserts nothing into the billing schema'
);

-- A retried request returns the organization already created and still carries the duplicate warning
select is(
  pg_temp.call_as(:'own2', 'authenticated',
    $$select set_config('t.dup2', public.create_organization('employer', 'acme  BAU gmbh', 'Acme Two', 'DE', 'F')::text, true)$$, 'aal1'),
  'ok', 'the second company repeats its request within the minute'
);
select is(
  (current_setting('t.dup2')::jsonb ->> 'organization_id') || '|' || (current_setting('t.dup2')::jsonb ->> 'duplicate_legal_name'),
  (current_setting('t.dup')::jsonb ->> 'organization_id') || '|true', 'the retry returns the same organization with the duplicate warning'
);
select is(
  (select count(*) from public.organizations where private.legal_name_key(legal_name) = 'acme bau gmbh'),
  2::bigint, 'the retry created no third organization'
);

-- Refusals write nothing
select is(
  (select count(*) from public.organizations where legal_name in ('Wk Co', 'Su Co', 'Rc Co', 'Sc Co'))
  || '|' || (select count(*) from public.organization_members m join public.organizations o on o.id = m.organization_id
             where o.legal_name in ('Wk Co', 'Su Co', 'Rc Co', 'Sc Co'))
  || '|' || (select count(*) from audit.log where action = 'organization_created' and actor_id in (:'wkr', :'sus'))
  || '|' || (select count(*) from audit.log where action = 'organization_created' and metadata ->> 'slug' in ('wk-co', 'su-co', 'rc-co', 'sc-co')),
  '0|0|0|0', 'the worker, suspended and refused-type calls wrote no organization, membership or audit row'
);

-- Cross-tenant reads and direct writes
select is(
  pg_temp.val_as(:'own2', 'aal2', format($$select count(*) from public.organizations where id = %L$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  '0', 'the owner of another organization cannot read organization X'
);
select is(
  pg_temp.val_as(:'nul', 'aal2', 'select count(*) from public.organizations'), '0', 'a user with no membership reads no organization'
);
select is(
  pg_temp.call_as(null, 'anon', 'select * from public.organizations'),
  '42501|permission denied for table organizations|', 'an anonymous caller cannot read organizations'
);
select is(
  pg_temp.call_as(null, 'anon', 'select * from public.organization_members'),
  '42501|permission denied for table organization_members|', 'an anonymous caller cannot read memberships'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated',
    format($$update public.organizations set legal_entity_identifier = 'ZZ999999', legal_entity_identifier_kind = 'other' where id = %L$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  '42501|permission denied for table organizations|', 'an identifier cannot be written directly'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated',
    $$insert into public.organizations (type, slug, legal_name, display_name, based_in_country) values ('employer', 'direct', 'Direct', 'Direct', 'DE')$$),
  '42501|permission denied for table organizations|', 'an organization cannot be inserted directly'
);

-- set_legal_entity_identifier: the owner at aal2 only, and only until a subscription exists
insert into public.organization_members (organization_id, user_id, role, accepted_at)
values ((current_setting('t.x')::jsonb ->> 'organization_id')::uuid, :'adm', 'admin', now()),
       ((current_setting('t.x')::jsonb ->> 'organization_id')::uuid, :'mem', 'member', now());

select is(
  pg_temp.call_as(:'adm', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_FORBIDDEN|', 'an admin cannot set the identifier'
);
select is(
  pg_temp.call_as(:'mem', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_FORBIDDEN|', 'a member cannot set the identifier'
);
select is(
  pg_temp.call_as(:'own2', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_FORBIDDEN|', 'the owner of another organization cannot set it'
);
select is(
  pg_temp.call_as(null, 'anon', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  '42501|permission denied for function set_legal_entity_identifier|', 'an anonymous caller is refused at EXECUTE'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id'), 'aal1'),
  'P0001|CHARA_FORBIDDEN|aal2_required', 'the owner at aal1 is refused'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_legal_entity_identifier(%L, '  ', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier', 'an empty identifier cannot be set'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE123456789', 'passport')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_INVALID_INPUT|legal_entity_identifier_kind', 'the kind passport cannot be set'
);
select is(
  (select legal_entity_identifier is null from public.organizations where id = (current_setting('t.x')::jsonb ->> 'organization_id')::uuid)
  || '|' || (select count(*) from audit.log where action = 'legal_entity_identifier_set'),
  'true|0', 'the refused calls changed nothing and wrote no audit row'
);
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'DE 123 456 789', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'ok', 'the owner at aal2 sets the identifier'
);
select is(
  (select format('%s|%s', legal_entity_identifier, legal_entity_identifier_kind)
   from public.organizations where id = (current_setting('t.x')::jsonb ->> 'organization_id')::uuid),
  'DE123456789|vat_number', 'it is stored normalised'
);
select is(
  (select format('%s|%s|%s', actor_id, metadata ->> 'kind', metadata::text like '%DE123456789%')
   from audit.log where action = 'legal_entity_identifier_set' and entity_id = current_setting('t.x')::jsonb ->> 'organization_id'),
  format('%s|vat_number|f', :'own1'), 'one audit row names the actor and the kind, and never the value'
);

-- Trial flag: another organization of the legal entity has a subscription that had a trial (a canceled one counts)
select is(
  pg_temp.call_as(:'late', 'authenticated',
    $$select set_config('t.e1', (public.create_organization('employer', 'Earlier Trial', 'Earlier Trial', 'DE', 'F', null, 'DE123456789', 'vat_number'))->>'organization_id', true)$$, 'aal1'),
  'ok', 'setup: a legal entity whose organization had a trial'
);
select is(
  pg_temp.call_as(:'gone', 'authenticated',
    $$select set_config('t.e2', (public.create_organization('employer', 'No Trial', 'No Trial', 'FR', 'F', null, 'FR999999999', 'vat_number'))->>'organization_id', true)$$, 'aal1'),
  'ok', 'setup: a legal entity whose organization had no trial'
);
insert into billing.subscriptions (organization_id, plan_code, status, trial_ends_at, provider)
values (current_setting('t.e1')::uuid, 'employer_starter', 'canceled', now() - interval '60 days', 'null'),
       (current_setting('t.e2')::uuid, 'employer_starter', 'active', null, 'null');
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.b1', public.create_organization('employer', 'Trial Co One', 'Trial Co One', 'DE', 'F', null, 'de 123 456 789', 'vat_number')::text, true)$$, 'aal1'),
  'ok', 'an organization naming a legal entity that had a trial is created, never blocked'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.b2', public.create_organization('employer', 'Trial Co Two', 'Trial Co Two', 'FR', 'F', null, 'fr 999 999 999', 'vat_number')::text, true)$$, 'aal1'),
  'ok', 'an organization naming another legal entity is created'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.b3', public.create_organization('employer', 'Trial Co Three', 'Trial Co Three', 'DE', 'F')::text, true)$$, 'aal1'),
  'ok', 'an organization without an identifier is created'
);
select is(
  (select format('%s|%s|%s', max(metadata ->> 'legal_entity_trial_used') filter (where entity_id = current_setting('t.b1')::jsonb ->> 'organization_id'),
     max(metadata ->> 'legal_entity_trial_used') filter (where entity_id = current_setting('t.b2')::jsonb ->> 'organization_id'),
     max(metadata ->> 'legal_entity_trial_used') filter (where entity_id = current_setting('t.b3')::jsonb ->> 'organization_id'))
   from audit.log where action = 'organization_created'),
  'true|false|false', 'the audit rows flag the legal entity that had a trial, and an empty identifier never matches'
);
select is(
  (select array_agg(k order by k) from jsonb_object_keys(current_setting('t.b1')::jsonb) k),
  array['duplicate_legal_name', 'organization_id', 'slug'], 'the result of the flagged call holds no trial information'
);

-- Locked once the organization has a subscription row
insert into billing.subscriptions (organization_id, plan_code, status, provider)
values ((current_setting('t.x')::jsonb ->> 'organization_id')::uuid, 'employer_starter', 'trialing', 'null');
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select public.set_legal_entity_identifier(%L, 'FR 999 999 999', 'vat_number')$$, current_setting('t.x')::jsonb ->> 'organization_id')),
  'P0001|CHARA_FORBIDDEN|legal_entity_identifier_locked', 'the owner cannot change the identifier once the lock applies'
);
select is(
  (select legal_entity_identifier from public.organizations where id = (current_setting('t.x')::jsonb ->> 'organization_id')::uuid),
  'DE123456789', 'the locked value is unchanged'
);

-- The free first month (setting free_first_month): a new organisation starts on the Basic plan of its type, once for
-- each legal entity.
select is(
  (select count(*) from billing.subscriptions where provider = 'none'), 0::bigint,
  'while free_first_month is off no registration of this file started a free month'
);
update private.settings set value = 'true' where key = 'free_first_month';
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.fm', public.create_organization('employer', 'Free Month GmbH', 'Free Month', 'DE', 'F', null, 'DE811907980', 'vat_number')::text, true)$$, 'aal1'),
  'ok', 'with free_first_month on an employer registers as before'
);
select is(
  (select format('%s|%s|%s|%s', s.plan_code, s.status, s.provider, s.trial_ends_at = now() + interval '30 days')
   from billing.subscriptions s where s.organization_id = (current_setting('t.fm')::jsonb ->> 'organization_id')::uuid),
  'employer_starter|trialing|none|t', 'and starts on Basic for the 30 trial days of the plan, with no payment provider'
);
select is(
  private.org_plan_code((current_setting('t.fm')::jsonb ->> 'organization_id')::uuid) || '|' || private.legal_entity_locked((current_setting('t.fm')::jsonb ->> 'organization_id')::uuid),
  'employer_starter|true', 'the organisation is on the Basic plan, and the identifier that gave it the free month is locked'
);
select is(
  (select count(*) from audit.log where action = 'billing.free_month_started' and entity_id = current_setting('t.fm')::jsonb ->> 'organization_id'),
  1::bigint, 'one audit row records the start'
);
select is(
  pg_temp.call_as(:'third', 'authenticated',
    $$select set_config('t.fm2', public.create_organization('employer', 'Free Month Zwei GmbH', 'Free Month Zwei', 'DE', 'F', null, 'DE 811 907 980', 'vat_number')::text, true)$$, 'aal1'),
  'ok', 'a second organisation with the same identifier registers'
);
select is(
  (select count(*) from billing.subscriptions where organization_id = (current_setting('t.fm2')::jsonb ->> 'organization_id')::uuid),
  0::bigint, 'and gets no free month: one for each legal entity'
);
update private.settings set value = 'false' where key = 'free_first_month';

select * from finish();
rollback;

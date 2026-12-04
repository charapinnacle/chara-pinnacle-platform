begin;
select plan(14);

\ir jobs_fixture.inc

-- The full worker profile (owner decision 2026-12-05): the worker's switch, the companies that may open it, the access log
-- rows and the document download. Acme (t.a: owner own1, member mem; based in DE) is on Basic, which has worker_search;
-- Free has no plan. wl is a listed worker in DE with a CV; wu is a worker whose card is not listed.

\set wl '00000000-0000-0000-0000-0000000f7201'
\set wu '00000000-0000-0000-0000-0000000f7202'
\set ufree '00000000-0000-0000-0000-0000000f7203'
\set cv '00000000-0000-0000-0000-0000000f7204'

update private.settings set value = 'true' where key in ('release_find_workers', 'entitlements_enforced');
insert into billing.subscriptions (organization_id, plan_code, status, provider)
values (current_setting('t.a')::uuid, 'employer_starter', 'active', 'null');

select pg_temp.new_user(:'ufree');
update public.profiles set account_kind = intended_account_kind where id = :'ufree';
select set_config('t.free', gen_random_uuid()::text, true);
insert into public.organizations (id, type, slug, legal_name, display_name, based_in_country)
values (current_setting('t.free')::uuid, 'employer', 'free-bau', 'Free Bau GmbH', 'Free Bau', 'DE');
insert into public.organization_members (organization_id, user_id, role, accepted_at)
values (current_setting('t.free')::uuid, :'ufree', 'owner', now());

select pg_temp.new_user(:'wl', 'worker');
select pg_temp.new_user(:'wu', 'worker');
update public.profiles set account_kind = 'worker' where id in (:'wl', :'wu');
insert into public.worker_profiles (user_id, first_name, last_name, current_country, current_city, headline, searchable)
values (:'wl', 'Amina', 'Okafor', 'DE', 'Hamburg', 'Welder', true),
       (:'wu', 'Bruno', 'Silva', 'DE', null, 'Electrician', false);
insert into public.worker_documents (id, worker_user_id, type, title, storage_path, file_name, mime, size_bytes, scan_status)
values (:'cv', :'wl', 'cv', 'My CV', :'wl' || '/' || :'cv' || '/cv.pdf', 'cv.pdf', 'application/pdf', 2048, 'clean');
select card_id::text as card from public.worker_profiles where user_id = :'wl' \gset

-- The worker's switch.
select is(pg_temp.call_as(:'wu', 'authenticated', $$select public.set_full_profile_visibility(true)$$, 'aal1'),
  'P0001|CHARA_INVALID_STATE|not_listed', 'a worker whose card is not listed cannot show the full profile');
select is(pg_temp.call_as(:'wl', 'authenticated', $$select public.set_full_profile_visibility(true)$$, 'aal1'), 'ok',
  'a listed worker shows the full profile');
select is(
  (select count(*) from audit.log where action = 'worker.full_profile_visibility_changed' and entity_id = :'wl'),
  1::bigint, 'the change is audited');
select is(pg_temp.call_as(:'own1', 'authenticated', $$select public.set_full_profile_visibility(true)$$, 'aal1'),
  'P0001|CHARA_FORBIDDEN|worker_account_required', 'a company account has no switch');

-- Opening it.
select is(
  pg_temp.call_as(:'mem', 'authenticated',
    format($$select set_config('t.cards', array(select public.full_profile_cards(%L::uuid, array[%L]::uuid[]))::text, true)$$,
      current_setting('t.a'), :'card'), 'aal1') || '|' || current_setting('t.cards', true),
  'ok|{' || :'card' || '}', 'the card is offered with View full profile to a paid member');
select is(
  pg_temp.call_as(:'mem', 'authenticated',
    format($$select set_config('t.profile', public.get_worker_full_profile(%L::uuid, %L::uuid)::text, true)$$,
      current_setting('t.a'), :'card'), 'aal1'),
  'ok', 'a member of a paid company opens the full profile');
select is(
  (select format('%s %s|%s|%s', p ->> 'first_name', p ->> 'last_name', p ->> 'current_city', p #>> '{documents,0,title}')
   from (select current_setting('t.profile')::jsonb p) x),
  'Amina Okafor|Hamburg|My CV', 'it holds the name, the city and the documents that passed the check');
select is(
  (select count(*) from audit.document_access_log
   where worker_user_id = :'wl' and purpose = 'full_profile_view' and organization_id = current_setting('t.a')::uuid),
  1::bigint, 'the opening is in the worker''s access log');
select is(
  pg_temp.call_as(:'ufree', 'authenticated',
    format($$select public.get_worker_full_profile(%L::uuid, %L::uuid)$$, current_setting('t.free'), :'card'), 'aal1'),
  'P0001|CHARA_FEATURE_NOT_IN_PLAN|worker_search', 'a company without a paid plan cannot open it');

-- Downloading the CV.
select is(
  pg_temp.call_as(:'own1', 'authenticated', format($$select * from public.document_access_grant(%L, 'full_profile')$$, :'cv'), 'aal1'),
  'P0001|CHARA_FORBIDDEN|aal2_required', 'an owner downloads only with two-step verification, as for applicants');
select is(
  pg_temp.call_as(:'mem', 'authenticated', format($$select * from public.document_access_grant(%L, 'full_profile')$$, :'cv')),
  'ok', 'a paid member downloads the CV');
select is(
  (select count(*) from audit.document_access_log where document_id = :'cv' and purpose = 'full_profile'),
  1::bigint, 'the download is in the worker''s access log');

-- Hiding the card ends it.
update public.worker_profiles set searchable = false where user_id = :'wl';
select is((select card_show_full_profile from public.worker_profiles where user_id = :'wl'), false,
  'hiding the card turns the full profile off');
select is(
  pg_temp.call_as(:'mem', 'authenticated',
    format($$select public.get_worker_full_profile(%L::uuid, %L::uuid)$$, current_setting('t.a'), :'card'), 'aal1'),
  'P0002|CHARA_NOT_FOUND|', 'a hidden card has no full profile');

select * from finish();
rollback;

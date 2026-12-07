begin;
select plan(9);

\ir apply_fixture.inc

-- public.invitable_vacancies (FR-P2 AC4): the vacancies "Invite to job" offers in a conversation with a worker. Acme (t.a:
-- owner own1, admin adm, member mem) has accepted contact requests of wa and wb, whose conversations the workers opened; wa
-- applied to one vacancy and has an invitation to another still waiting. Beta (t.b: admin adm2) takes no part.

update private.settings set value = 'true' where key in ('release_messaging', 'release_find_workers');
update private.settings set value = 'false' where key = 'entitlements_enforced';
select current_setting('t.a') as acme \gset
select current_setting('t.b') as beta \gset
insert into billing.subscriptions (organization_id, plan_code, status, provider) values (:'acme', 'employer_starter', 'active', 'null');

select pg_temp.open_job('Applied welder') as j_applied \gset
select pg_temp.open_job('Invited welder') as j_invited \gset
select pg_temp.open_job('Free welder') as j_free \gset
select pg_temp.seed_job('{"title": "Draft welder", "status": "draft"}') as j_draft \gset
select pg_temp.open_job('Hidden welder', null, '{"moderation_state": "hidden"}') as j_hidden \gset
select pg_temp.open_job('Beta welder', :'beta') as j_beta \gset

insert into public.contact_requests (organization_id, worker_user_id, card_id, message, status, expires_at, responded_at)
select :'acme', w.user_id, w.card_id, 'Welding work in Hamburg.', 'accepted', now() + interval '30 days', now()
from public.worker_profiles w where w.user_id in (:'wa', :'wb');
select pg_temp.call_as(:'wa', 'authenticated', format($f$select set_config('t.cwa', public.open_conversation('contact_request', %L)::text, true)$f$,
  (select id from public.contact_requests where worker_user_id = :'wa')), 'aal1') as opened \gset
select pg_temp.call_as(:'wb', 'authenticated', format($f$select set_config('t.cwb', public.open_conversation('contact_request', %L)::text, true)$f$,
  (select id from public.contact_requests where worker_user_id = :'wb')), 'aal1') as opened \gset
select current_setting('t.cwa') as cwa \gset
select current_setting('t.cwb') as cwb \gset

select pg_temp.apply_as(:'wa', :'j_applied') as applied \gset
select pg_temp.call_as(:'mem', 'authenticated', format('select public.invite_to_job(%L, %L)', :'cwa', :'j_invited'), 'aal1') as invited \gset

-- The titles offered to p_user in p_conv among this test's vacancies, comma-separated, or 'sqlstate|message|detail'.
create function pg_temp.offered(p_user uuid, p_conv uuid, p_aal text default 'aal1') returns text
language plpgsql as $$
declare
  v_result text;
  v_state text;
  v_message text;
  v_detail text;
begin
  perform set_config('request.jwt.claims',
    case when p_user is null then '' else json_build_object('sub', p_user, 'role', 'authenticated', 'aal', p_aal)::text end, true);
  execute format('set local role %I', case when p_user is null then 'anon' else 'authenticated' end);
  begin
    select coalesce(string_agg(v.title, ',' order by v.title), '') into v_result
    from public.invitable_vacancies(p_conv) v where v.title like '% welder';
  exception when others then
    get stacked diagnostics v_state = returned_sqlstate, v_message = message_text, v_detail = pg_exception_detail;
    v_result := format('%s|%s|%s', v_state, v_message, coalesce(v_detail, ''));
  end;
  reset role;
  perform set_config('request.jwt.claims', '', true);
  return v_result;
end;
$$;

select ok(
  has_function_privilege('authenticated', 'public.invitable_vacancies(uuid)', 'execute')
  and not has_function_privilege('anon', 'public.invitable_vacancies(uuid)', 'execute'),
  'signed-in callers may call it, visitors may not'
);
select is(:'applied' || '|' || :'invited', 'ok|ok', 'wa applied to one vacancy and has an invitation to another');

select is(pg_temp.offered(:'mem', :'cwa'), 'Free welder',
  'to wa: the open vacancies without the one applied to, the one with an invitation waiting, drafts, hidden ones and Beta''s');
select is(pg_temp.offered(:'adm', :'cwb', 'aal2'), 'Applied welder,Free welder,Invited welder',
  'to wb, who did neither: every open, visible vacancy of Acme');

update public.connections set status = 'declined', status_changed_at = now() where kind = 'invite_to_job' and job_id = :'j_invited';
select is(pg_temp.offered(:'mem', :'cwa'), 'Free welder,Invited welder', 'an invitation that no longer waits does not keep its vacancy out');

select is(pg_temp.offered(:'own1', :'cwa'), 'P0001|CHARA_FORBIDDEN|aal2_required', 'an owner needs two-step verification');
select is(
  pg_temp.offered(:'wa', :'cwa') || ';' || pg_temp.offered(:'adm2', :'cwa', 'aal2') || ';' || pg_temp.offered(:'mem', gen_random_uuid()),
  '42501|CHARA_FORBIDDEN|;42501|CHARA_FORBIDDEN|;42501|CHARA_FORBIDDEN|',
  'the worker of the conversation, another organisation and a made-up conversation are refused'
);
select is(pg_temp.offered(null, :'cwa'), '42501|permission denied for function invitable_vacancies|', 'a visitor is refused');

update private.settings set value = 'false' where key = 'release_messaging';
select is(pg_temp.offered(:'mem', :'cwa'), 'P0002|CHARA_NOT_FOUND|', 'nothing while release 2c messaging is off');

select * from finish();
rollback;

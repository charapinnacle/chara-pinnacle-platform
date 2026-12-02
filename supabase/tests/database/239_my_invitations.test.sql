begin;
select plan(11);

\ir organizations_fixture.inc

select is(pg_temp.call_as(:'own1', 'authenticated',
  $$select set_config('t.a', (public.create_organization('employer', 'Acme Bau GmbH', 'Acme Bau', 'DE', 'F'))->>'organization_id', true)$$, 'aal1'), 'ok', 'setup call succeeds');
select is(pg_temp.call_as(:'own1', 'authenticated', format($$
  select set_config('t.tokoth', (select token from public.invite_member(current_setting('t.a')::uuid, 'oth@example.test', 'member')), true),
         set_config('t.w', (select token from public.invite_member(current_setting('t.a')::uuid, %L, 'member')), true),
         set_config('t.b', (select token from public.invite_member(current_setting('t.a')::uuid, 'bea@example.test', 'admin')), true)
$$, :'wkr' || '@example.test')), 'ok', 'the owner invites a company account, a worker account and another company account');
select set_config('t.inv_id', (select id::text from public.organization_invitations where email = 'bea@example.test'), true);

select is(
  pg_temp.val_as(:'inv', 'aal1', $$select format('%s|%s|%s', count(*), min(organization_name), min(role::text)) from public.my_invitations()$$),
  '1|Acme Bau|admin', 'a company account sees the open invitation to its address, whatever the letter case'
);
select is(pg_temp.val_as(:'wkr', 'aal1', $$select count(*)::text from public.my_invitations()$$), '0',
  'a worker account sees no invitation');
select is(pg_temp.val_as(:'own2', 'aal1', $$select count(*)::text from public.my_invitations()$$), '0',
  'an account whose address was not invited sees none');
select is(
  pg_temp.call_as(:'oth', 'authenticated', $$select public.accept_invitation_by_id(current_setting('t.inv_id')::uuid)$$, 'aal1'),
  'P0001|CHARA_INVITATION_INVALID|', 'an invitation to another address cannot be accepted by id'
);
select is(
  pg_temp.call_as(:'wkr', 'authenticated', format($$select public.accept_invitation_by_id(%L::uuid)$$,
    (select id from public.organization_invitations where email = :'wkr' || '@example.test')), 'aal1'),
  'P0001|CHARA_FORBIDDEN|workers_cannot_join_organizations', 'a worker cannot accept by id'
);
select is(
  pg_temp.call_as(:'inv', 'authenticated', $$select public.accept_invitation_by_id(current_setting('t.inv_id')::uuid)$$, 'aal1'),
  'ok', 'the invited company account accepts by id'
);
select is(
  (select format('%s|%s', m.role, i.accepted_at is not null) from public.organization_members m
   join public.organization_invitations i on i.organization_id = m.organization_id and i.id = current_setting('t.inv_id')::uuid
   where m.user_id = :'inv'),
  'admin|t', 'the account joins with the invited role and the invitation is used'
);
select is(pg_temp.val_as(:'inv', 'aal1', $$select count(*)::text from public.my_invitations()$$), '0',
  'an accepted invitation is no longer listed');
select is(
  pg_temp.call_as(:'oth', 'authenticated', $$select public.accept_invitation(current_setting('t.tokoth')) is not null$$, 'aal1'),
  'ok', 'accepting by the emailed token still works'
);

select * from finish();
rollback;

-- A person who already has a company account sees the open invitations sent to their confirmed address inside the app and
-- accepts one there, so an invitation email lost to spam does not keep them out. Accepting by id is as safe as by token:
-- the address of the invitation must still be the caller's confirmed address, which is what the token proves by email.
-- accept_invitation keeps its behaviour; its checks move to private.accept_invitation_row, shared by both entries.

create function private.accept_invitation_row(p_invitation uuid) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
  v_email text;
  v_invitation public.organization_invitations;
  v_type public.organization_type;
begin
  if v_uid is null then
    raise exception 'CHARA_FORBIDDEN';
  end if;

  select * into v_profile from public.profiles p where p.id = v_uid;
  if not found or v_profile.account_kind is null then
    raise exception 'CHARA_FORBIDDEN';
  end if;
  if v_profile.account_kind <> 'company' then
    raise exception 'CHARA_FORBIDDEN' using detail = 'workers_cannot_join_organizations';
  end if;
  if v_profile.status <> 'active' then
    raise exception 'CHARA_FORBIDDEN' using detail = 'profile_not_active';
  end if;

  select lower(u.email) into v_email from auth.users u where u.id = v_uid and u.email_confirmed_at is not null;
  if v_email is null then
    raise exception 'CHARA_FORBIDDEN' using detail = 'email_unconfirmed';
  end if;

  select * into v_invitation from public.organization_invitations i where i.id = p_invitation for update;
  if not found or not private.invitation_is_open(v_invitation) or v_invitation.email <> v_email::extensions.citext then
    raise exception 'CHARA_INVITATION_INVALID';
  end if;
  v_type := private.org_type(v_invitation.organization_id);
  if v_type <> 'employer' and not private.release_on('release_partner_directories') then
    raise exception 'CHARA_FORBIDDEN' using detail = 'release_off';
  end if;
  if v_type <> coalesce(v_profile.intended_organization_type, 'employer') then
    raise exception 'CHARA_FORBIDDEN' using detail = 'organization_type_mismatch';
  end if;
  if exists (
    select 1 from public.organization_members m
    where m.organization_id = v_invitation.organization_id and m.user_id = v_uid
  ) then
    raise exception 'CHARA_CONFLICT' using detail = 'already_a_member';
  end if;

  insert into public.organization_members (organization_id, user_id, role, invited_by, accepted_at)
  values (v_invitation.organization_id, v_uid, v_invitation.role, v_invitation.invited_by, now());
  update public.organization_invitations set accepted_at = now() where id = v_invitation.id;

  perform audit.record(
    'invitation_accepted', 'organization_invitation', v_invitation.id::text,
    jsonb_build_object('organization_id', v_invitation.organization_id, 'role', v_invitation.role)
  );
  return v_invitation.organization_id;
end;
$$;

revoke all on function private.accept_invitation_row(uuid) from public, anon, authenticated, service_role;

create or replace function public.accept_invitation(p_token text) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  return private.accept_invitation_row((
    select i.id from public.organization_invitations i
    where i.token_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex')
  ));
end;
$$;

create function public.accept_invitation_by_id(p_invitation uuid) returns uuid
language sql
security definer
set search_path = ''
as $$
  select private.accept_invitation_row(p_invitation);
$$;

revoke all on function public.accept_invitation_by_id(uuid) from public, anon, authenticated, service_role;
grant execute on function public.accept_invitation_by_id(uuid) to authenticated;

-- The open invitations to the caller's confirmed address that their account can accept: a company account, an organisation
-- of the type it registered as, not one it already belongs to. A worker or an unconfirmed address gets none.
create function public.my_invitations()
returns table (id uuid, organization_name text, role public.member_role, expires_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select i.id, o.display_name, i.role, i.expires_at
  from public.organization_invitations i
  join public.organizations o on o.id = i.organization_id
  join public.profiles p on p.id = (select auth.uid())
  join auth.users u on u.id = p.id
  where p.account_kind = 'company'
    and p.status = 'active'
    and u.email_confirmed_at is not null
    and i.email = lower(u.email)::extensions.citext
    and private.invitation_is_open(i)
    and o.type = coalesce(p.intended_organization_type, 'employer')
    and (o.type = 'employer' or private.release_on('release_partner_directories'))
    and not exists (select 1 from public.organization_members m where m.organization_id = o.id and m.user_id = p.id)
  order by i.created_at desc;
$$;

revoke all on function public.my_invitations() from public, anon, authenticated, service_role;
grant execute on function public.my_invitations() to authenticated;

create index organization_invitations_open_email on public.organization_invitations (email) where accepted_at is null;

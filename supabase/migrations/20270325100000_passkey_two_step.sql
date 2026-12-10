-- A passkey is a two-step device as an authenticator app is (D93), so mfa_enrolled counts any verified factor. Auth
-- enables only the authenticator app and the passkey, so a verified factor is one of the two. The bodies are those of
-- 20261008100000 and 20261101110200 otherwise; create or replace keeps the grants.

create or replace function public.list_organization_members(p_org uuid, p_limit integer default 50, p_after_user uuid default null)
returns table (
  user_id uuid, display_name text, email text, role public.member_role, accepted_at timestamptz, mfa_enrolled boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_manager boolean;
begin
  select private.role_rank(m.role) >= private.role_rank('admin') into v_manager
  from public.organization_members m
  where m.organization_id = p_org and m.user_id = (select auth.uid()) and m.accepted_at is not null;
  if v_manager is null then
    raise exception 'CHARA_FORBIDDEN';
  end if;
  if v_manager and not private.is_aal2() then
    raise exception 'CHARA_FORBIDDEN' using detail = 'aal2_required';
  end if;

  return query
  select
    m.user_id,
    p.display_name,
    case when v_manager then u.email::text end,
    m.role,
    m.accepted_at,
    case when v_manager and m.role <> 'member' then exists (
      select 1 from auth.mfa_factors f
      where f.user_id = m.user_id and f.status = 'verified'
    ) end
  from public.organization_members m
  join public.profiles p on p.id = m.user_id
  join auth.users u on u.id = m.user_id
  where m.organization_id = p_org and m.accepted_at is not null
    and (p_after_user is null or m.user_id > p_after_user)
  order by m.user_id
  limit least(greatest(coalesce(p_limit, 50), 1), 100);
end;
$$;

create or replace function public.list_platform_staff(p_limit integer default 50, p_after_id bigint default null)
returns table (
  id bigint, user_id uuid, display_name text, email text, role public.platform_role, granted_by uuid,
  granted_by_email text, granted_at timestamptz, revoked_at timestamptz, mfa_enrolled boolean, last_sign_in_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform private.assert_staff(array['admin']::public.platform_role[]);

  return query
  select
    s.id,
    s.user_id,
    p.display_name,
    u.email::text,
    s.role,
    s.granted_by,
    g.email::text,
    s.granted_at,
    s.revoked_at,
    exists (
      select 1 from auth.mfa_factors f
      where f.user_id = s.user_id and f.status = 'verified'
    ),
    u.last_sign_in_at
  from public.platform_staff s
  join public.profiles p on p.id = s.user_id
  join auth.users u on u.id = s.user_id
  left join auth.users g on g.id = s.granted_by
  where p_after_id is null or s.id < p_after_id
  order by s.id desc
  limit least(greatest(coalesce(p_limit, 50), 1), 100);
end;
$$;

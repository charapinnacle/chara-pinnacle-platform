-- The list of all users of the console's Users page, newest first, for the two administrator roles as
-- admin_search_users. Each row is the account as the search shows it (never a candidate's name, FR-F1 AC3), with when it
-- last signed in and the organisations it belongs to, by name and type. Keyset pages in the order (created_at desc, id):
-- pass the created_at and id of the last row for the next page.

create function public.admin_list_users(
  p_limit integer default 50, p_after_created timestamptz default null, p_after_id uuid default null
) returns table (
  id uuid,
  display_name text,
  email text,
  account_kind public.account_kind,
  status public.profile_status,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  organizations text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform private.assert_staff(array['admin', 'trust_safety']::public.platform_role[]);
  return query
  select p.id, p.display_name, u.email::text, p.account_kind, p.status, p.created_at, u.last_sign_in_at,
    (select string_agg(o.display_name || ' (' || replace(o.type::text, '_', ' ') || ')', ', ' order by o.display_name)
     from public.organization_members m join public.organizations o on o.id = m.organization_id
     where m.user_id = p.id)
  from public.profiles p
  join auth.users u on u.id = p.id
  where p_after_id is null or (p.created_at, p.id) < (p_after_created, p_after_id)
  order by p.created_at desc, p.id desc
  limit least(greatest(coalesce(p_limit, 50), 1), 100);
end;
$$;

revoke all on function public.admin_list_users(integer, timestamptz, uuid) from public, anon, authenticated, service_role;
grant execute on function public.admin_list_users(integer, timestamptz, uuid) to authenticated;

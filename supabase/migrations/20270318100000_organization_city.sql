-- The city a company is based in, next to its country: optional, set on the company profile by an owner or admin. It is
-- kept apart from update_organization_profile so that function keeps its signature.

alter table public.organizations
  add column based_in_city text
    check (char_length(based_in_city) between 1 and 100 and based_in_city !~ '[[:cntrl:]]');

create function public.set_organization_city(p_org uuid, p_city text) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_city text := nullif(btrim(p_city), '');
begin
  -- Caller, active profile, owner or admin role, aal2 and an active organisation; locks the organisation row.
  perform private.assert_org_manager(p_org, 'admin');
  if char_length(v_city) > 100 or v_city ~ '[[:cntrl:]]' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'city';
  end if;
  if v_city is not distinct from (select o.based_in_city from public.organizations o where o.id = p_org) then
    return;
  end if;
  update public.organizations set based_in_city = v_city where id = p_org;
  perform audit.record(
    'organization.updated', 'organization', p_org::text,
    jsonb_build_object('changed_fields', jsonb_build_array('based_in_city'), 'duplicate_legal_name', false)
  );
end;
$$;

revoke all on function public.set_organization_city(uuid, text) from public, anon, authenticated, service_role;
grant execute on function public.set_organization_city(uuid, text) to authenticated;

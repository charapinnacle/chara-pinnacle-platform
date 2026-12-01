-- Company logos: the owner or an admin of any organisation (employer, recruitment or staffing company) uploads a logo,
-- shown where the company itself is shown. The file goes straight from the browser to Storage through a signed upload
-- URL, as candidate documents do, and is accepted only at the name the organisation reserved for it: a reservation
-- (start_organization_logo_upload), the upload, then the confirmation (set_organization_logo), which audits the change.
-- Logos are public images (a public bucket, PNG, JPEG or WebP up to 1 MiB; no SVG, which can carry script).

alter table public.organizations
  add column logo_path text,
  add column logo_pending_path text,
  add constraint organizations_logo_path_check
    check (logo_path is null or logo_path ~ ('^' || id::text || '/[0-9a-f-]{36}\.(png|jpg|webp)$')),
  add constraint organizations_logo_pending_path_check
    check (logo_pending_path is null or logo_pending_path ~ ('^' || id::text || '/[0-9a-f-]{36}\.(png|jpg|webp)$'));

-- Storage ---------------------------------------------------------------------------------------------------------------

-- The public bucket (mirrored in supabase/config.toml), shaped <organisation>/<uuid>.<extension>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('organization-logos', 'organization-logos', true, 1048576, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

-- Whether the caller is an owner or admin of the organisation whose reserved logo name p_name is.
create function private.organization_logo_upload_allowed(p_name text) returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organizations o
    join public.organization_members m on m.organization_id = o.id
    where o.logo_pending_path = p_name and o.status = 'active'
      and m.user_id = (select auth.uid()) and m.role in ('owner', 'admin') and m.accepted_at is not null
  )
$$;

revoke all on function private.organization_logo_upload_allowed(text) from public, anon, authenticated, service_role;
grant execute on function private.organization_logo_upload_allowed(text) to authenticated;

-- Whether the caller is an owner or admin of the organisation whose folder p_name is in, and p_name is not its current
-- logo: the files left behind by a replaced logo or an abandoned upload can be removed, the logo in use cannot.
create function private.organization_logo_removable(p_name text) returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organizations o
    join public.organization_members m on m.organization_id = o.id
    where o.id::text = split_part(p_name, '/', 1) and o.logo_path is distinct from p_name
      and m.user_id = (select auth.uid()) and m.role in ('owner', 'admin') and m.accepted_at is not null
  )
$$;

revoke all on function private.organization_logo_removable(text) from public, anon, authenticated, service_role;
grant execute on function private.organization_logo_removable(text) to authenticated;

create policy organization_logos_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'organization-logos' and private.organization_logo_upload_allowed(name));

create policy organization_logos_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'organization-logos' and private.organization_logo_removable(name));

-- Storage finds an object before it deletes it, so the files that may be removed may also be read (the public address
-- serves every logo to everyone in any case).
create policy organization_logos_select on storage.objects
  for select to authenticated
  using (bucket_id = 'organization-logos' and private.organization_logo_removable(name));

-- Functions -------------------------------------------------------------------------------------------------------------

-- Reserves the name of a new logo of p_mime and answers it; the caller then asks Storage for a signed upload URL for it.
create function public.start_organization_logo_upload(p_org uuid, p_mime text) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_extension text := case p_mime when 'image/png' then 'png' when 'image/jpeg' then 'jpg' when 'image/webp' then 'webp' end;
  v_path text;
begin
  -- Caller, active profile, owner or admin role, aal2 and an active organisation; locks the organisation row.
  perform private.assert_org_manager(p_org, 'admin');
  if v_extension is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'mime';
  end if;
  v_path := p_org::text || '/' || gen_random_uuid()::text || '.' || v_extension;
  update public.organizations set logo_pending_path = v_path where id = p_org;
  return v_path;
end;
$$;

revoke all on function public.start_organization_logo_upload(uuid, text) from public, anon, authenticated, service_role;
grant execute on function public.start_organization_logo_upload(uuid, text) to authenticated;

-- Makes the uploaded file the logo once it is in Storage; answers the previous logo, which the caller removes.
create function public.set_organization_logo(p_org uuid) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_old text;
  v_new text;
begin
  perform private.assert_org_manager(p_org, 'admin');
  select o.logo_path, o.logo_pending_path into v_old, v_new from public.organizations o where o.id = p_org;
  if v_new is null or not exists (select 1 from storage.objects s where s.bucket_id = 'organization-logos' and s.name = v_new) then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'logo_missing';
  end if;
  update public.organizations set logo_path = v_new, logo_pending_path = null where id = p_org;
  perform audit.record('organization.logo_changed', 'organization', p_org::text,
    jsonb_build_object('before', v_old, 'after', v_new));
  return v_old;
end;
$$;

revoke all on function public.set_organization_logo(uuid) from public, anon, authenticated, service_role;
grant execute on function public.set_organization_logo(uuid) to authenticated;

-- Takes the logo off; answers it, so the caller removes the file.
create function public.remove_organization_logo(p_org uuid) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_old text;
begin
  perform private.assert_org_manager(p_org, 'admin');
  select o.logo_path into v_old from public.organizations o where o.id = p_org;
  if v_old is null then
    return null;
  end if;
  update public.organizations set logo_path = null where id = p_org;
  perform audit.record('organization.logo_changed', 'organization', p_org::text, jsonb_build_object('before', v_old, 'after', null));
  return v_old;
end;
$$;

revoke all on function public.remove_organization_logo(uuid) from public, anon, authenticated, service_role;
grant execute on function public.remove_organization_logo(uuid) to authenticated;

-- The logos of the organisations of a page, for everyone: only those of an active organisation that moderation has not
-- hidden (an employer has no moderation state: only partner profiles are hidden). At most 100 ids at a time.
create function public.organization_logos(p_ids uuid[]) returns table (id uuid, logo_path text)
language sql
stable
security definer
set search_path = ''
as $$
  select o.id, o.logo_path
  from public.organizations o
  where o.id = any (p_ids[1:100]) and o.logo_path is not null and o.status = 'active'
    and (o.moderation_state is null or o.moderation_state = 'visible')
$$;

revoke all on function public.organization_logos(uuid[]) from public, anon, authenticated, service_role;
grant execute on function public.organization_logos(uuid[]) to anon, authenticated;

-- The logo of one organisation by its address, for its public page; under the same conditions.
create function public.organization_logo(p_slug text) returns text
language sql
stable
security definer
set search_path = ''
as $$
  select o.logo_path
  from public.organizations o
  where o.slug = p_slug and o.status = 'active' and (o.moderation_state is null or o.moderation_state = 'visible')
$$;

revoke all on function public.organization_logo(text) from public, anon, authenticated, service_role;
grant execute on function public.organization_logo(text) to anon, authenticated;

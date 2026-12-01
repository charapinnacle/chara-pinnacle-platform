-- The name a person shows as in the app (profiles.display_name): set by the person on the Settings page and shown in the
-- account menu instead of the email address. A candidate's name is the one on the passport, so this is for company
-- users; a blank name clears it. The column keeps its own check (1 to 100 characters).

create function public.set_display_name(p_name text) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_name text := nullif(btrim(p_name, E' \t\r\n'), '');
begin
  if v_uid is null then
    raise exception 'CHARA_FORBIDDEN';
  end if;
  if v_name is not null and char_length(v_name) > 100 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'name';
  end if;
  update public.profiles set display_name = v_name where id = v_uid and status = 'active';
  if not found then
    raise exception 'CHARA_FORBIDDEN' using detail = 'profile_not_active';
  end if;
end;
$$;

revoke all on function public.set_display_name(text) from public, anon, authenticated, service_role;
grant execute on function public.set_display_name(text) to authenticated;

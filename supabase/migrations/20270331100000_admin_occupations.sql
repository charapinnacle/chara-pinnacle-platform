-- Occupations in the admin console (owner's decision, 12 Dec 2026). A Platform Administrator renames an occupation or
-- changes its search words, so a title people type ("DevOps", "driver") finds its ISCO-08 unit group in every occupation
-- picker and in Find workers. No occupation is added: the 436 unit groups cover every job, and a code outside ISCO-08
-- would mean nothing to the partners who read it.

create function public.admin_save_occupation(p_code text, p_label text, p_synonyms text[]) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text := btrim(p_code);
  v_label text := btrim(p_label);
  v_words text[];
  v_old public.occupations;
begin
  perform private.assert_staff(array['admin']::public.platform_role[]);
  if char_length(coalesce(v_label, '')) not between 2 and 120 or v_label ~ '[[:cntrl:]]' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'name';
  end if;
  -- Trimmed, without empty ones, and each once whatever its case, in the order given.
  select coalesce(array_agg(t.w order by t.n), '{}') into v_words
  from (
    select distinct on (lower(btrim(u.s))) btrim(u.s) as w, u.n
    from unnest(coalesce(p_synonyms, '{}')) with ordinality as u(s, n)
    where btrim(u.s) <> ''
    order by lower(btrim(u.s)), u.n
  ) t;
  if cardinality(v_words) > 100 or exists (select 1 from unnest(v_words) w where char_length(w) > 60 or w ~ '[[:cntrl:]]') then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'synonyms';
  end if;

  select * into v_old from public.occupations o where o.code = v_code for update;
  if not found then
    raise exception 'CHARA_NOT_FOUND';
  end if;
  if exists (select 1 from public.occupations o where lower(o.label) = lower(v_label) and o.code <> v_code) then
    raise exception 'CHARA_CONFLICT' using detail = 'name';
  end if;
  if v_old.label = v_label and v_old.synonyms = v_words then
    return v_code;
  end if;
  update public.occupations set label = v_label, synonyms = v_words where code = v_code;
  perform private.audit_admin('occupation.updated', 'occupation', v_code, null, jsonb_build_object(
    'before', jsonb_build_object('name', v_old.label, 'synonyms', to_jsonb(v_old.synonyms)),
    'after', jsonb_build_object('name', v_label, 'synonyms', to_jsonb(v_words))
  ));
  return v_code;
end;
$$;

revoke all on function public.admin_save_occupation(text, text, text[]) from public, anon, authenticated, service_role;
grant execute on function public.admin_save_occupation(text, text, text[]) to authenticated;

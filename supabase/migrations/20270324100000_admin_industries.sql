-- Industries in the admin console (owner's decision, 9 Dec 2026). A Platform Administrator renames an industry, changes
-- its search words or adds one, and reads what companies named under Other, which tells what to add. A new industry
-- takes the first free letter: A to U are the ISIC sections and Z is Other, so V, W, X and Y are left, as the table and
-- every industry filter take one letter.

create function public.admin_save_industry(p_code text, p_name text, p_synonyms text[]) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text := nullif(upper(btrim(p_code)), '');
  v_name text := btrim(p_name);
  v_words text[];
  v_old public.industries;
begin
  perform private.assert_staff(array['admin']::public.platform_role[]);
  if char_length(coalesce(v_name, '')) not between 2 and 120 or v_name ~ '[[:cntrl:]]' then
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
  if exists (select 1 from public.industries i where lower(i.name) = lower(v_name) and i.code is distinct from v_code) then
    raise exception 'CHARA_CONFLICT' using detail = 'name';
  end if;

  if v_code is null then
    select l into v_code from unnest(array['V', 'W', 'X', 'Y']) l
    where not exists (select 1 from public.industries i where i.code = l)
    order by l limit 1;
    if v_code is null then
      raise exception 'CHARA_LIMIT_REACHED' using detail = 'industries';
    end if;
    insert into public.industries (code, name, synonyms) values (v_code, v_name, v_words);
    perform private.audit_admin('industry.created', 'industry', v_code, null,
      jsonb_build_object('name', v_name, 'synonyms', to_jsonb(v_words)));
    return v_code;
  end if;

  select * into v_old from public.industries i where i.code = v_code for update;
  if not found then
    raise exception 'CHARA_NOT_FOUND';
  end if;
  if v_old.name = v_name and v_old.synonyms = v_words then
    return v_code;
  end if;
  update public.industries set name = v_name, synonyms = v_words where code = v_code;
  perform private.audit_admin('industry.updated', 'industry', v_code, null, jsonb_build_object(
    'before', jsonb_build_object('name', v_old.name, 'synonyms', to_jsonb(v_old.synonyms)),
    'after', jsonb_build_object('name', v_name, 'synonyms', to_jsonb(v_words))
  ));
  return v_code;
end;
$$;

revoke all on function public.admin_save_industry(text, text, text[]) from public, anon, authenticated, service_role;
grant execute on function public.admin_save_industry(text, text, text[]) to authenticated;

-- What companies named under Other, the same words once whatever their case, the most used first.
create function public.admin_list_industry_other() returns table (name text, companies integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform private.assert_staff(array['admin']::public.platform_role[]);
  return query
    select min(o.industry_other), count(*)::integer
    from public.organizations o
    where o.industry_code = 'Z'
    group by lower(o.industry_other)
    order by count(*) desc, min(o.industry_other)
    limit 200;
end;
$$;

revoke all on function public.admin_list_industry_other() from public, anon, authenticated, service_role;
grant execute on function public.admin_list_industry_other() to authenticated;

-- search_jobs of 20270202100000 with the keyword matched at the start of words: every word of the keyword must still
-- match, but "devop" now finds "DevOps" and "weld" finds "welder". A word in the middle of another ("ops" in "DevOps")
-- still finds nothing. The words come from plainto_tsquery and each gets the prefix mark :*, through the tsquery's own
-- quoted text, so no keyword reaches the query syntax. The GIN index on search_vector serves prefix matches.
create or replace function public.search_jobs(
  p_q text default null,
  p_country text default null,
  p_city text default null,
  p_occupation text default null,
  p_industry text default null,
  p_employment_type public.employment_type default null,
  p_salary_min numeric default null,
  p_salary_currency text default null,
  p_salary_period public.salary_period default null,
  p_accommodation boolean default null,
  p_visa_support boolean default null,
  p_recruitment public.recruitment_preference default null,
  p_employer text default null,
  p_experience integer default null,
  p_cursor text default null,
  p_limit integer default null
) returns table (
  id uuid,
  title text,
  employer_display_name text,
  employer_slug text,
  country_code text,
  city text,
  employment_type public.employment_type,
  salary_min numeric,
  salary_max numeric,
  salary_currency text,
  salary_period public.salary_period,
  accommodation boolean,
  visa_support boolean,
  recruitment_preference public.recruitment_preference,
  created_at timestamptz,
  next_cursor text
)
language plpgsql
stable
security definer
set search_path = ''
set plan_cache_mode = 'force_custom_plan'
set extra_float_digits = 3
as $$
declare
  v_q text := nullif(btrim(p_q), '');
  v_country text := upper(p_country);
  v_city text := nullif(btrim(p_city), '');
  v_employer text := nullif(btrim(p_employer), '');
  v_currency text := upper(p_salary_currency);
  v_limit integer := least(greatest(coalesce(p_limit, 20), 1), 50);
  v_tsq tsquery;
  v_city_key text;
  v_employer_like text;
  v_cursor_rank real;
  v_cursor_created timestamptz;
  v_cursor_id uuid;
begin
  if char_length(v_q) > 100 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_q';
  end if;
  if v_country !~ '^[A-Z]{2}$' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_country';
  end if;
  if char_length(v_city) > 100 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_city';
  end if;
  if char_length(v_employer) not between 2 and 100 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_employer';
  end if;
  if p_experience not between 0 and 40 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_experience';
  end if;
  if char_length(p_occupation) > 10 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_occupation';
  end if;
  if char_length(p_industry) > 10 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_industry';
  end if;
  if p_recruitment = 'both' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_recruitment';
  end if;
  if p_salary_min is not null then
    if p_salary_min <= 0 or p_salary_min > 9999999.99 then
      raise exception 'CHARA_INVALID_INPUT' using detail = 'p_salary_min';
    end if;
    if v_currency is null or v_currency !~ '^[A-Z]{3}$' then
      raise exception 'CHARA_INVALID_INPUT' using detail = 'p_salary_currency';
    end if;
    if p_salary_period is null then
      raise exception 'CHARA_INVALID_INPUT' using detail = 'p_salary_period';
    end if;
  end if;

  if p_cursor is not null then
    begin
      if p_cursor !~ '^[0-9]+(\.[0-9]+)?(e[+-][0-9]+)?\|[0-9T:.Z-]+\|[0-9a-f-]{36}$' then
        raise exception 'CHARA_INVALID_INPUT' using detail = 'p_cursor';
      end if;
      v_cursor_rank := split_part(p_cursor, '|', 1)::real;
      v_cursor_created := split_part(p_cursor, '|', 2)::timestamptz;
      v_cursor_id := split_part(p_cursor, '|', 3)::uuid;
    exception when others then
      raise exception 'CHARA_INVALID_INPUT' using detail = 'p_cursor';
    end;
  end if;

  if v_q is not null then
    v_tsq := regexp_replace(
      plainto_tsquery('simple', extensions.unaccent('extensions.unaccent'::regdictionary, v_q))::text, '''( |$)', ''':*\1', 'g'
    )::tsquery;
  end if;
  v_city_key := private.fold_text(v_city);
  if v_employer is not null then
    v_employer_like := '%' || replace(replace(replace(private.fold_text(v_employer), '\', '\\'), '%', '\%'), '_', '\_') || '%';
  end if;

  return query
  with hits as (
    select
      j.id, j.title, o.display_name, o.slug, j.country_code, j.city, j.employment_type, j.salary_min, j.salary_max,
      j.salary_currency, j.salary_period, j.accommodation, j.visa_support, j.recruitment_preference, j.created_at,
      r.rank
    from public.jobs j
    join public.organizations o on o.id = j.organization_id
    cross join lateral (
      select case when v_tsq is null then 0::real else ts_rank(j.search_vector, v_tsq) end as rank
    ) r
    where j.status = 'open' and j.deleted_at is null and j.moderation_state = 'visible'
      and (v_tsq is null or j.search_vector @@ v_tsq)
      and (v_country is null or j.country_code = v_country)
      and (v_city_key is null or private.fold_text(j.city) = v_city_key)
      and (v_employer_like is null or private.fold_text(o.display_name) like v_employer_like)
      and (p_experience is null or j.required_experience_years is null or j.required_experience_years <= p_experience)
      and (p_occupation is null or j.occupation_id = p_occupation)
      and (p_industry is null or j.industry_code = p_industry)
      and (p_employment_type is null or j.employment_type = p_employment_type)
      and (p_salary_min is null
           or (j.salary_currency = v_currency and j.salary_period = p_salary_period and j.salary_max >= p_salary_min))
      and (p_accommodation is not true or j.accommodation)
      and (p_visa_support is not true or j.visa_support)
      and (p_recruitment is null or j.recruitment_preference in ('both', p_recruitment))
      and (v_cursor_id is null
           or (v_tsq is null and (j.created_at, j.id) < (v_cursor_created, v_cursor_id))
           or (v_tsq is not null and (r.rank, j.created_at, j.id) < (v_cursor_rank, v_cursor_created, v_cursor_id)))
    order by r.rank desc, j.created_at desc, j.id desc
    limit v_limit + 1
  ),
  numbered as (
    select h.*, row_number() over (order by h.rank desc, h.created_at desc, h.id desc) as n
    from hits h
  )
  select
    p.id, p.title, p.display_name, p.slug, p.country_code, p.city, p.employment_type, p.salary_min, p.salary_max,
    p.salary_currency, p.salary_period, p.accommodation, p.visa_support, p.recruitment_preference, p.created_at,
    case
      when p.n = v_limit and exists (select 1 from numbered x where x.n > v_limit)
        then p.rank::text || '|' || to_char(p.created_at at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') || '|' || p.id
    end
  from numbered p
  where p.n <= v_limit
  order by p.n;
end;
$$;

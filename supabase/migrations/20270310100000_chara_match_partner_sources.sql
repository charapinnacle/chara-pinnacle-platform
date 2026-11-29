-- CHARA Match: on a local or an international search, a partner whose declared source countries all fall on the other
-- side of the search is no longer a match (ARCHITECTURE.md section 9.3; brief section 7: local means workers in the
-- destination, international workers from other countries). A staffing company that sources only from the destination
-- was counted on an international search although none of its listings counted towards the workforce range or the
-- source countries. A partner that declares no source country is still matched, as nothing says it cannot supply.
-- public.chara_match of 20270306100000_chara_match.sql with that condition; its grants carry over.
create or replace function public.chara_match(
  p_org uuid, p_destination text, p_industry text, p_occupation text, p_workers integer, p_start date,
  p_recruitment public.recruitment_preference
) returns table (run_id uuid, inputs jsonb, summary jsonb, created_at timestamptz)
language plpgsql
security definer
set search_path = ''
set plan_cache_mode = 'force_custom_plan'
as $$
declare
  v_uid uuid := (select auth.uid());
  v_destination text := upper(btrim(p_destination));
  v_industry text := upper(btrim(p_industry));
  v_occupation text := btrim(p_occupation);
  v_today date := (now() at time zone 'utc')::date;
  v_fresh_since timestamptz := private.workforce_fresh_since();
  v_min integer := private.stats_min_count();
  v_max integer := coalesce(
    (select (s.value #>> '{}')::integer from private.settings s where s.key = 'match_results_max'), 200);
  v_need integer;
  v_run public.match_runs;
  v_partners uuid[];
  v_workers integer;
  v_recruitment integer;
  v_staffing integer;
  v_supply integer;
  v_source_codes text[];
  v_sources jsonb;
begin
  perform private.assert_match_runner(p_org);
  perform private.check_rate_limit('chara_match', v_uid);

  if v_destination is null or not exists (select 1 from public.countries c where c.code = v_destination) then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_destination';
  end if;
  if v_industry is null or not exists (select 1 from public.industries i where i.code = v_industry) then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_industry';
  end if;
  if v_occupation is null or not exists (select 1 from public.occupations o where o.code = v_occupation) then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_occupation';
  end if;
  if p_workers is null or p_workers not between 1 and 100000 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_workers';
  end if;
  if p_start is null or p_start < v_today or p_start > (v_today + interval '36 months')::date then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_start';
  end if;
  if p_recruitment is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'p_recruitment';
  end if;
  -- 10 % of the workers needed, at least one.
  v_need := greatest(ceil(p_workers / 10.0)::integer, 1);

  insert into public.match_runs (organization_id, created_by, inputs)
  values (p_org, v_uid, jsonb_build_object(
    'destination', v_destination, 'industry', v_industry, 'occupation', v_occupation, 'workers', p_workers,
    'start', p_start, 'recruitment', p_recruitment))
  returning * into v_run;

  -- Workers: the listed cards of the occupation that may work in or prefer the destination.
  with candidates as (
    select c.card_id, c.availability, c.available_from,
      exists (
        select 1 from public.worker_work_authorizations a
        where a.worker_user_id = c.user_id and a.country_code = v_destination
          and (a.expires_on is null or a.expires_on >= v_today)
      ) as authorized,
      exists (
        select 1 from public.worker_preferred_countries pc where pc.worker_user_id = c.user_id and pc.country_code = v_destination
      ) as prefers
    from private.worker_cards c
    where c.listed and c.occupation_id = v_occupation
      and (p_recruitment = 'both' or (p_recruitment = 'local') = (c.current_country = v_destination))
  ),
  reasoned as (
    select c.card_id, (
      select coalesce(jsonb_agg(jsonb_build_object('rule', r.rule, 'points', w.points, 'detail', r.detail) order by r.n), '[]'::jsonb)
      from (values
        (1, 'occupation', v_occupation),
        (2, 'work_authorization', case when c.authorized then v_destination end),
        (3, 'preferred_country', case when not c.authorized and c.prefers then v_destination end),
        (4, 'availability', case
          when c.availability = 'now' then 'now'
          when c.availability = 'from_date' and c.available_from <= p_start then c.available_from::text
        end)
      ) r (n, rule, detail)
      cross join lateral (select private.match_weight('worker', r.rule) as points) w
      where r.detail is not null and w.points > 0
    ) as reasons
    from candidates c
    where c.authorized or c.prefers
  ),
  scored as (
    select r.*, (select coalesce(sum((e ->> 'points')::integer), 0) from jsonb_array_elements(r.reasons) e)::integer as score
    from reasoned r
  ),
  kept as (
    insert into public.match_results (run_id, entity_type, entity_id, score, reasons)
    select v_run.id, 'worker', s.card_id, s.score, s.reasons
    from scored s
    order by s.score desc, s.card_id
    limit v_max
  )
  select count(*)::integer into v_workers from scored;

  -- Partners: the public partners that serve the destination and list the occupation, whose recruitment type fits and,
  -- when they declare source countries, at least one of which fits the recruitment type.
  select
    coalesce(array_agg(p.id), '{}'),
    (count(*) filter (where p.type = 'recruitment_company'))::integer,
    (count(*) filter (where p.type = 'staffing_company' or p.staffing_service))::integer
  into v_partners, v_recruitment, v_staffing
  from (
    select o.id, o.type,
      o.type = 'recruitment_company' and exists (
        select 1 from public.organization_service_types st where st.organization_id = o.id and st.service = 'staffing'
      ) as staffing_service
    from public.organizations o
    where o.type in ('recruitment_company', 'staffing_company')
      and o.listed_at is not null and o.review_status <> 'declined' and o.status = 'active'
      and o.moderation_state = 'visible'
      and (p_recruitment = 'both' or o.recruitment_type in ('both', p_recruitment))
      and (
        p_recruitment = 'both'
        or not exists (
          select 1 from public.organization_geographies g where g.organization_id = o.id and g.scope = 'sources_from'
        )
        or exists (
          select 1 from public.organization_geographies g
          where g.organization_id = o.id and g.scope = 'sources_from'
            and (p_recruitment = 'local') = (g.country_code = v_destination)
        )
      )
      and exists (
        select 1 from public.organization_geographies g
        where g.organization_id = o.id and g.scope = 'serves_market' and g.country_code = v_destination
      )
      and exists (
        select 1 from public.organization_occupations oo where oo.organization_id = o.id and oo.occupation_id = v_occupation
      )
  ) p;

  with facts as (
    select o.id, o.type,
      o.type = 'recruitment_company' and exists (
        select 1 from public.organization_service_types st where st.organization_id = o.id and st.service = 'staffing'
      ) as staffing_service,
      array(
        select g.country_code from public.organization_geographies g
        where g.organization_id = o.id and g.scope = 'sources_from'
          and (p_recruitment = 'both' or (p_recruitment = 'local') = (g.country_code = v_destination))
        order by g.country_code
      ) as sources,
      exists (
        select 1 from public.organization_industries i where i.organization_id = o.id and i.industry_code = v_industry
      ) as industry,
      (select sum(a.available)::integer
       from public.workforce_availability a
       where a.organization_id = o.id and a.occupation_id = v_occupation and a.confirmed_at > v_fresh_since
         and a.available_from <= p_start
         and (p_recruitment = 'both' or (p_recruitment = 'local') = (a.source_country = v_destination))) as supply
    from public.organizations o
    where o.id = any (v_partners)
  ),
  kinds as (
    select f.*, k.kind
    from facts f
    cross join (values ('recruitment_partner'), ('staffing_partner')) k (kind)
    where (k.kind = 'recruitment_partner' and f.type = 'recruitment_company')
       or (k.kind = 'staffing_partner' and (f.type = 'staffing_company' or f.staffing_service))
  ),
  reasoned as (
    select k.id, k.kind, (
      select coalesce(jsonb_agg(jsonb_build_object('rule', r.rule, 'points', w.points, 'detail', r.detail) order by r.n), '[]'::jsonb)
      from (values
        (1, 'serves_destination', v_destination),
        (2, 'occupation', v_occupation),
        (3, 'sources_from', case when cardinality(k.sources) > 0 then array_to_string(k.sources[1:5], ',') end),
        (4, 'industry', case when k.industry then v_industry end),
        (5, 'availability', case when k.supply >= v_need then private.workforce_band(k.supply) end)
      ) r (n, rule, detail)
      cross join lateral (select private.match_weight(k.kind, r.rule) as points) w
      where r.detail is not null and w.points > 0
    ) as reasons
    from kinds k
  ),
  scored as (
    select r.*, (select coalesce(sum((e ->> 'points')::integer), 0) from jsonb_array_elements(r.reasons) e)::integer as score
    from reasoned r
  )
  insert into public.match_results (run_id, entity_type, entity_id, score, reasons)
  select v_run.id, s.kind, s.id, s.score, s.reasons
  from (select s.*, row_number() over (partition by s.kind order by s.score desc, s.id) as n from scored s) s
  where s.n <= v_max;

  -- The workforce of the partners' fresh listings of the occupation available by the start, from the source countries
  -- the recruitment type allows.
  select coalesce(sum(a.available), 0)::integer, coalesce(array_agg(distinct a.source_country), '{}')
  into v_supply, v_source_codes
  from public.workforce_availability a
  where a.organization_id = any (v_partners) and a.occupation_id = v_occupation and a.confirmed_at > v_fresh_since
    and a.available_from <= p_start
    and (p_recruitment = 'both' or (p_recruitment = 'local') = (a.source_country = v_destination));
  select coalesce(jsonb_agg(jsonb_build_object('code', c.code, 'name', c.name) order by c.name, c.code), '[]'::jsonb)
  into v_sources
  from public.countries c
  where c.code = any (v_source_codes);

  update public.match_runs r
  set summary = jsonb_build_object(
    'matching_workers', case when v_workers > 0 and v_workers < v_min then null else v_workers end,
    'workers_fewer_than', case when v_workers > 0 and v_workers < v_min then v_min end,
    'recruitment_partners', v_recruitment,
    'staffing_partners', v_staffing,
    'available_workforce', private.workforce_band(v_supply),
    'source_countries', v_sources)
  where r.id = v_run.id
  returning * into v_run;

  insert into stats.partner_searches (kind, filter_names, destination_country, result_count)
  values (
    'chara_match',
    array['destination', 'industry', 'occupation', 'min_workers', 'timeframe', 'recruitment_type'],
    v_destination,
    least(cardinality(v_partners), 50)
  );

  return query select v_run.id, v_run.inputs, v_run.summary, v_run.created_at;
end;
$$;

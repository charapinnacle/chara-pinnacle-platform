-- The pages that list the open vacancies of one place, or of one occupation in one place (D93): one entry for
-- each country, each city of a country, each occupation in a country and each occupation in a city that has at least
-- p_min_jobs public vacancies (1 when missing or lower), as one JSON array of {occupation, country, city, jobs}, the
-- entry with the most vacancies first. A city is one city as the search compares it (private.fold_text: case and accents
-- do not count), and the spelling that most of its vacancies use is the one returned. p_country keeps the entries of one
-- country, which is all a page needs to find itself. One JSON value, because the Data API cuts a set of rows at 100 (as
-- list_sitemap_jobs). Definer rights: private.fold_text is not for anon. The where clause is the public predicate, so the
-- answer is the same for everybody and counts nothing a visitor cannot open. It reads every public vacancy (of the
-- country) once; the capacity target is 10,000 (NFR-P1), and the sitemap that asks for all of them is kept five minutes.
create function public.list_job_search_pages(p_min_jobs integer default null, p_country text default null)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    jsonb_agg(
      jsonb_build_object('occupation', g.occupation_id, 'country', g.country_code, 'city', g.city, 'jobs', g.jobs)
      order by g.jobs desc, g.country_code, g.city nulls first, g.occupation_id nulls first
    ),
    '[]'::jsonb
  )
  from (
    select
      j.occupation_id,
      j.country_code,
      case when grouping(private.fold_text(j.city)) = 0 then mode() within group (order by j.city) end as city,
      count(*) as jobs
    from public.jobs j
    where j.status = 'open' and j.deleted_at is null and j.moderation_state = 'visible'
      and (p_country is null or j.country_code = p_country)
    group by grouping sets (
      (j.country_code),
      (j.country_code, private.fold_text(j.city)),
      (j.occupation_id, j.country_code),
      (j.occupation_id, j.country_code, private.fold_text(j.city))
    )
    having count(*) >= greatest(coalesce(p_min_jobs, 1), 1)
  ) g
$$;

revoke all on function public.list_job_search_pages(integer, text) from public, anon, authenticated, service_role;
grant execute on function public.list_job_search_pages(integer, text) to anon, authenticated;

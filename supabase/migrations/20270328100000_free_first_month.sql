-- The first month is free for every company, without a card: an employer, a recruitment company and a staffing company
-- start on the Basic plan of their type when they register, for the trial days of that plan (30). Nothing is asked for
-- and nothing is charged. The free month is a subscription row of provider 'none', the provider of a subscription that
-- the platform itself gives. It ends in one of two ways:
--   - the company chooses a plan: checkout is open during the free month, the provider's trial covers the days that are
--     left, and the provider's subscription takes the place of the free month when its first event arrives;
--   - the month runs out: a daily job ends it and the company is on the free plan of its type, as after any
--     subscription that ended (private.pause_jobs_on_lapse). The job ends nothing while plans cannot be bought
--     (setting payments_available), so nobody is moved down without a way to stay.
-- One free month for each legal entity: a company whose identifier already had a trial starts on the free plan
-- (private.legal_entity_trial_used), and a company that had its free month gets no second trial at checkout
-- (private.billing_trial_used reads the row).
--
-- The free month is given while the setting free_first_month is on. It starts off, as the release switches do, and an
-- administrator switches it on in the settings editor. An organisation that registered before gets its free month only
-- if private.start_free_month is run for it.

insert into private.settings (key, value) values ('free_first_month', 'false');

insert into private.setting_rules (key, value_type, min, max, label, release_feature) values
  ('free_first_month', 'boolean', null, null, 'Free first month: a new company starts on the Basic plan of its type without a card', null);

-- get_public_settings of 20270311100000_payments_available.sql with free_first_month, which the pricing pages read to
-- say whether the free trial needs a card.
create or replace function public.get_public_settings() returns table (key text, value text)
language sql
stable
security definer
set search_path = ''
as $$
  select s.key, s.value #>> '{}'
  from private.settings s
  where s.key = any (array[
    'legal_entity_name', 'legal_entity_address', 'legal_entity_registration_number', 'legal_entity_vat_id',
    'legal_entity_email', 'privacy_contact', 'data_protection_contact', 'release_partner_directories',
    'partner_review_target_working_days', 'licence_number_patterns', 'licence_valid_until_max_years',
    'workforce_listing_stale_days', 'workforce_confirm_reminder_days', 'workforce_available_from_max_days',
    'release_job_orders', 'release_candidate_submissions', 'release_messaging', 'release_find_workers',
    'release_data_export', 'requirement_open_days', 'requirement_extension_days', 'requirement_closing_reminder_days',
    'response_documents_max', 'message_body_max_chars', 'contact_request_repeat_days', 'contact_request_decline_days',
    'contact_request_expiry_days', 'release_boosts', 'release_chara_match', 'release_corridors',
    'payments_available', 'free_first_month'
  ])
$$;

alter table billing.subscriptions drop constraint subscriptions_provider_check;
alter table billing.subscriptions
  add constraint subscriptions_provider_check check (provider in ('null', 'stripe', 'none'));

comment on table billing.subscriptions is
  'Written by the billing webhook, and by private.start_free_month for the free first month (provider none). An organization without a non-canceled row is on the free plan of its type (private.org_plan_code).';

-- The plan of the free month is the default trial plan of the organisation type: Basic for each of the three types.
update billing.plans set is_default_trial = true
where code in ('recruitment_partner', 'staffing_partner') and not is_default_trial;

-- The page shows a free month as such and offers the plans during it; the provider itself tells nothing else.
grant select (provider) on billing.subscriptions to authenticated;

create or replace view public.v_my_subscription with (security_invoker = true) as
select distinct on (s.organization_id)
  s.organization_id, s.plan_code, p.name as plan_name, s.status, s.trial_ends_at, s.current_period_end, s.cancel_at,
  s.past_due_since, s.provider = 'none' as free_month
from billing.subscriptions s
left join billing.plans p on p.code = s.plan_code
order by s.organization_id, (s.status = 'canceled'), s.created_at desc;

-- Starts the free month of an organisation that never had a subscription. Nothing happens for an organisation type
-- without a default trial plan.
create function private.start_free_month(p_org uuid) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_plan billing.plans;
  v_ends timestamptz;
begin
  if exists (select 1 from billing.subscriptions s where s.organization_id = p_org) then
    return;
  end if;
  select p.* into v_plan
  from billing.plans p
  join public.organizations o on o.type = p.org_type
  where o.id = p_org and p.is_default_trial and p.trial_days > 0
  order by p.sort
  limit 1;
  if not found then
    return;
  end if;
  v_ends := now() + make_interval(days => v_plan.trial_days);
  insert into billing.subscriptions (
    organization_id, plan_code, status, trial_ends_at, current_period_start, current_period_end, provider
  ) values (p_org, v_plan.code, 'trialing', v_ends, now(), v_ends, 'none');
  perform private.billing_audit(
    'billing.free_month_started', 'organization', p_org::text,
    jsonb_build_object('plan_code', v_plan.code, 'trial_ends_at', v_ends)
  );
end;
$$;

revoke all on function private.start_free_month(uuid) from public, anon, authenticated, service_role;

-- create_organization of 20270323100000_industry_search_words_and_other.sql with the free month: started in the same
-- transaction as the organisation while free_first_month is on, unless its legal entity already had a trial.
create or replace function public.create_organization(p_type organization_type, p_legal_name text, p_display_name text, p_based_in_country text, p_industry_code text, p_website text DEFAULT NULL::text, p_identifier text DEFAULT NULL::text, p_identifier_kind text DEFAULT NULL::text, p_description text DEFAULT NULL::text, p_industry_other text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
  v_id uuid := gen_random_uuid();
  v_legal text := btrim(p_legal_name);
  v_display text := coalesce(nullif(btrim(p_display_name), ''), btrim(p_legal_name));
  v_partner boolean := p_type in ('recruitment_company', 'staffing_company');
  v_industry text := case when v_partner then null else upper(btrim(p_industry_code)) end;
  v_identifier text;
  v_base text;
  v_slug text;
  v_n integer := 1;
  v_existing public.organizations;
  v_duplicate boolean;
  v_same_type boolean;
  v_trial_used boolean;
  v_constraint text;
  v_column text;
begin
  if v_uid is null then
    raise exception 'CHARA_FORBIDDEN';
  end if;

  select * into v_profile from public.profiles p where p.id = v_uid for no key update;
  if not found or v_profile.account_kind is distinct from 'company' then
    raise exception 'CHARA_FORBIDDEN' using detail = 'company_account_required';
  end if;
  if v_profile.status <> 'active' then
    raise exception 'CHARA_FORBIDDEN' using detail = 'profile_not_active';
  end if;
  if p_type is null or (v_partner and not private.release_on('release_partner_directories')) then
    raise exception 'CHARA_FORBIDDEN' using detail = 'organization_type_not_available';
  end if;
  if p_type <> coalesce(v_profile.intended_organization_type, 'employer') then
    raise exception 'CHARA_FORBIDDEN' using detail = 'organization_type_mismatch';
  end if;
  if v_legal is null or (not v_partner and p_industry_code is null) then
    raise exception 'CHARA_INVALID_INPUT' using detail = case when v_legal is null then 'legal_name' else 'industry_code' end;
  end if;
  if v_industry = 'Z' and nullif(btrim(p_industry_other), '') is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'industry_other';
  end if;
  v_identifier := private.legal_entity_identifier(p_identifier, p_identifier_kind);
  if v_partner and v_identifier is null then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'legal_entity_identifier';
  end if;
  if v_partner and char_length(btrim(coalesce(p_description, ''), E' \t\r\n')) < 50 then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'description';
  end if;

  select o.* into v_existing
  from public.organization_members m
  join public.organizations o on o.id = m.organization_id
  where m.user_id = v_uid and m.role = 'owner'
    and private.legal_name_key(o.legal_name) = private.legal_name_key(v_legal)
    and o.created_at > now() - interval '1 minute';
  if found then
    return jsonb_build_object(
      'organization_id', v_existing.id, 'slug', v_existing.slug,
      'duplicate_legal_name', exists (
        select 1 from public.organizations o
        where private.legal_name_key(o.legal_name) = private.legal_name_key(v_legal) and o.id <> v_existing.id
      )
    );
  end if;
  if (select count(*) from public.organization_members m where m.user_id = v_uid and m.role = 'owner')
     >= (select (value #>> '{}')::integer from private.settings where key = 'organizations_per_user_max') then
    raise exception 'CHARA_LIMIT_REACHED' using detail = 'organizations';
  end if;

  v_duplicate := exists (
    select 1 from public.organizations o where private.legal_name_key(o.legal_name) = private.legal_name_key(v_legal)
  );
  v_trial_used := private.legal_entity_trial_used(v_identifier);

  v_base := btrim(left(btrim(regexp_replace(lower(extensions.unaccent(v_display)), '[^a-z0-9]+', '-', 'g'), '-'), 60), '-');
  if v_base = '' then
    v_base := 'org-' || left(v_id::text, 8);
  end if;

  loop
    v_slug := case when v_n = 1 then v_base
      else btrim(left(v_base, 51), '-') || '-' || case when v_n < 5 then substr(md5(random()::text), 1, 6) else left(v_id::text, 8) end
    end;
    begin
      insert into public.organizations (
        id, type, slug, legal_name, display_name, based_in_country, industry_code, industry_other, website,
        legal_entity_identifier, legal_entity_identifier_kind, description
      )
      values (
        v_id, p_type, v_slug, v_legal, v_display, upper(btrim(p_based_in_country)), v_industry,
        case when v_industry = 'Z' then btrim(p_industry_other) end,
        nullif(btrim(p_website), ''), v_identifier, case when v_identifier is not null then p_identifier_kind end,
        nullif(btrim(p_description, E' \t\r\n'), '')
      );
      exit;
    exception
      when unique_violation then
        if v_n >= 5 then
          raise exception 'CHARA_CONFLICT' using detail = 'slug';
        end if;
        v_n := v_n + 1;
      when check_violation or not_null_violation then
        get stacked diagnostics v_constraint = constraint_name, v_column = column_name;
        raise exception 'CHARA_INVALID_INPUT' using detail = coalesce(nullif(v_constraint, ''), v_column);
    end;
  end loop;

  insert into public.organization_members (organization_id, user_id, role, accepted_at)
  values (v_id, v_uid, 'owner', now());

  if not v_trial_used
     and coalesce((select (value #>> '{}')::boolean from private.settings where key = 'free_first_month'), false) then
    perform private.start_free_month(v_id);
  end if;

  -- The links were written by the trigger organizations_identifier_links.
  v_same_type := exists (
    select 1 from private.organization_identifier_links l where l.organization_id = v_id and l.same_type
  );

  perform audit.record(
    'organization_created', 'organization', v_id::text,
    jsonb_build_object(
      'slug', v_slug, 'type', p_type, 'duplicate_legal_name', v_duplicate, 'legal_entity_trial_used', v_trial_used
    ) || case when v_partner then jsonb_build_object('duplicate_identifier_same_type', v_same_type) else '{}'::jsonb end
  );
  return jsonb_build_object('organization_id', v_id, 'slug', v_slug, 'duplicate_legal_name', v_duplicate);
end;
$function$;

-- The identifier of a legal entity is locked once a payment has started (20261102100000_billing_checkout.sql). A free
-- month locks the identifier the organisation has, so that it cannot be swapped to give another organisation a second
-- free month; an employer that registered without one may still record it, once.
create or replace function private.legal_entity_locked(p_org uuid) returns boolean
language sql
stable
set search_path = ''
as $$
  select exists (select 1 from billing.subscriptions s where s.organization_id = p_org and s.provider <> 'none')
    or exists (select 1 from billing.customers c where c.organization_id = p_org and c.customer_ref is not null)
    or exists (
      select 1 from billing.subscriptions s
      join public.organizations o on o.id = s.organization_id
      where s.organization_id = p_org and s.provider = 'none' and o.legal_entity_identifier is not null
    )
$$;

-- billing_checkout_start of 20261127100000_partner_checkout.sql with two changes: a free month does not count as a
-- subscription that refuses the checkout, and during it the trial of the provider is the number of days that are left
-- (rounded up), so the first payment falls on the day the free month would have ended.
create or replace function public.billing_checkout_start(
  p_org uuid,
  p_plan_code text,
  p_billing_country text,
  p_vat_id text,
  p_registration_number text,
  p_terms_version integer,
  p_provider text default 'null',
  p_disclosed_trial_days integer default null
) returns table (price_ref text, customer_ref text, trial_days integer, slug text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_org public.organizations;
  v_plan billing.plans;
  v_country text := upper(btrim(p_billing_country));
  v_vat text := private.normalize_legal_identifier(p_vat_id);
  v_reg text := private.normalize_legal_identifier(p_registration_number);
  v_terms integer;
  v_price_ref text;
  v_customer_ref text;
  v_used boolean;
  v_trial integer;
  v_linked_provider text;
begin
  perform private.assert_company_account();
  perform private.assert_org_manager(p_org, 'admin');
  select * into v_org from public.organizations o where o.id = p_org;

  if p_provider is null or p_provider not in ('null', 'stripe') then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'provider', errcode = '22023';
  end if;
  select * into v_plan from billing.plans p where p.code = p_plan_code;
  if not found then
    raise exception 'CHARA_FORBIDDEN' using detail = 'unknown_plan';
  end if;
  if v_plan.org_type <> v_org.type then
    raise exception 'CHARA_FORBIDDEN' using detail = 'plan_not_for_org_type', errcode = '42501';
  end if;
  if not v_plan.is_public or v_plan.price_minor <= 0 or v_plan.contact_sales then
    raise exception 'CHARA_FORBIDDEN' using detail = 'plan_not_sold';
  end if;
  if v_org.type <> 'employer' and not private.release_on('release_partner_directories') then
    raise exception 'CHARA_FORBIDDEN' using detail = 'release_off', errcode = '42501';
  end if;

  if v_country is null or v_country !~ '^[A-Z]{2}$' or not exists (select 1 from public.countries c where c.code = v_country) then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'billing_country', errcode = '22023';
  end if;
  if v_vat is null and v_reg is null then
    if v_org.legal_entity_identifier is null then
      raise exception 'CHARA_FORBIDDEN' using detail = 'legal_entity_identifier_required';
    end if;
    raise exception 'CHARA_INVALID_INPUT' using detail = 'identifier', errcode = '22023';
  end if;
  if v_vat is not null and v_vat !~ '^[A-Z]{2}[A-Z0-9]{6,12}$' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'vat_id', errcode = '22023';
  end if;
  if v_reg is not null and v_reg !~ '^[A-Z0-9]{4,32}$' then
    raise exception 'CHARA_INVALID_INPUT' using detail = 'registration_number', errcode = '22023';
  end if;

  v_terms := private.current_legal_version('subscription-and-billing-terms');
  if v_terms is null then
    raise exception 'CHARA_FORBIDDEN' using detail = 'terms_not_published';
  end if;
  if p_terms_version is distinct from v_terms then
    raise exception 'CHARA_FORBIDDEN' using detail = 'terms_version_mismatch';
  end if;

  if exists (
    select 1 from billing.subscriptions s
    where s.organization_id = p_org and s.status <> 'canceled' and s.provider <> 'none'
  ) then
    raise exception 'CHARA_FORBIDDEN' using detail = 'already_subscribed';
  end if;

  select r.provider_price_ref into v_price_ref
  from billing.plan_provider_refs r where r.plan_code = p_plan_code and r.provider = p_provider;
  if p_provider = 'stripe' and v_price_ref is null then
    raise exception 'CHARA_UNAVAILABLE' using detail = 'plan_not_synced';
  end if;

  select c.provider into v_linked_provider
  from billing.customers c where c.organization_id = p_org and c.customer_ref is not null;
  if v_linked_provider is distinct from p_provider and v_linked_provider is not null then
    raise exception 'CHARA_FORBIDDEN' using detail = 'provider_mismatch';
  end if;

  v_used := private.billing_trial_used(p_org, v_country, v_vat, v_reg);
  v_trial := coalesce(
    (select greatest(ceil(extract(epoch from s.trial_ends_at - now()) / 86400)::integer, 0)
     from billing.subscriptions s
     where s.organization_id = p_org and s.provider = 'none' and s.status = 'trialing'),
    case when v_used then 0 else v_plan.trial_days end
  );

  insert into billing.customers as c (organization_id, provider, billing_country, vat_id, registration_number)
  values (p_org, p_provider, v_country, v_vat, v_reg)
  on conflict (organization_id) do update
    set provider = excluded.provider,
        billing_country = excluded.billing_country,
        vat_id = excluded.vat_id,
        registration_number = excluded.registration_number
  returning c.customer_ref into v_customer_ref;

  if p_disclosed_trial_days is not null and p_disclosed_trial_days <> v_trial then
    return query select v_price_ref, v_customer_ref, v_trial, v_org.slug;
    return;
  end if;

  if not exists (
    select 1 from (
      select c.action, c.version from public.consents c
      where c.user_id = v_uid and c.purpose = 'subscription-and-billing-terms'
      order by c.id desc limit 1
    ) latest
    where latest.action = 'granted' and latest.version = v_terms
  ) then
    insert into public.consents (user_id, purpose, version, action)
    values (v_uid, 'subscription-and-billing-terms', v_terms, 'granted');
  end if;

  perform audit.record(
    'billing.checkout_started', 'organization', p_org::text,
    jsonb_build_object('plan_code', p_plan_code, 'trial_days', v_trial, 'legal_entity_trial_used', v_used)
  );
  return query select v_price_ref, v_customer_ref, v_trial, v_org.slug;
end;
$$;

-- apply_subscription of 20261103120000_webhook_processing.sql with one addition: the first event of a provider's
-- subscription ends the free month, because an organisation has one live subscription row. The cancellation of a
-- subscription the database never recorded changes nothing during a free month (stale), so the free month is not
-- treated as a lapse.
create or replace function billing.apply_subscription(p_ev billing.provider_events, p_org uuid, out outcome text, out from_status text, out to_status text)
language plpgsql
set search_path = ''
as $$
declare
  v_p jsonb := p_ev.payload;
  v_ref text := v_p ->> 'providerSubscriptionRef';
  v_status text := case p_ev.kind when 'subscription.canceled' then 'canceled' else v_p ->> 'status' end;
  v_row billing.subscriptions := billing.subscription_for(p_org, p_ev.provider, v_ref);
  v_plan billing.plans;
  v_customer text;
begin
  if v_row.id is not null and (v_row.status = 'canceled' or v_row.last_provider_event_at > p_ev.provider_created_at) then
    outcome := 'stale';
    return;
  end if;

  select * into v_plan from billing.plans pl where pl.code = v_p ->> 'planCode';
  if (p_ev.kind <> 'subscription.canceled' or v_row.id is null)
     and (v_plan.code is null or v_plan.org_type is distinct from (select o.type from public.organizations o where o.id = p_org)) then
    outcome := 'unknown_plan';
    return;
  end if;

  v_customer := coalesce(
    v_row.provider_customer_ref, v_p ->> 'providerCustomerRef',
    (select c.customer_ref from billing.customers c where c.organization_id = p_org and c.provider = p_ev.provider)
  );
  from_status := v_row.status;
  to_status := v_status;

  if v_row.id is null then
    if v_status = 'canceled' and exists (
      select 1 from billing.subscriptions s
      where s.organization_id = p_org and s.provider = 'none' and s.status <> 'canceled'
    ) then
      outcome := 'stale';
      return;
    end if;
    update billing.subscriptions s set status = 'canceled'
    where s.organization_id = p_org and s.provider = 'none' and s.status <> 'canceled';
    insert into billing.subscriptions (
      organization_id, plan_code, status, trial_ends_at, current_period_start, current_period_end, cancel_at,
      last_provider_event_at, provider, provider_customer_ref, provider_subscription_ref
    ) values (
      p_org, v_plan.code, v_status, (v_p ->> 'trialEndsAt')::timestamptz, (v_p ->> 'currentPeriodStart')::timestamptz,
      (v_p ->> 'currentPeriodEnd')::timestamptz, (v_p ->> 'cancelAt')::timestamptz, p_ev.provider_created_at,
      p_ev.provider, v_customer, v_ref
    );
  else
    update billing.subscriptions s
    set plan_code = coalesce(v_plan.code, s.plan_code),
        status = v_status,
        trial_ends_at = coalesce((v_p ->> 'trialEndsAt')::timestamptz, s.trial_ends_at),
        current_period_start = coalesce((v_p ->> 'currentPeriodStart')::timestamptz, s.current_period_start),
        current_period_end = coalesce((v_p ->> 'currentPeriodEnd')::timestamptz, s.current_period_end),
        cancel_at = (v_p ->> 'cancelAt')::timestamptz,
        past_due_since = case when v_status in ('active', 'trialing') then null else s.past_due_since end,
        last_provider_event_at = greatest(s.last_provider_event_at, p_ev.provider_created_at),
        provider_customer_ref = v_customer,
        provider_subscription_ref = coalesce(s.provider_subscription_ref, v_ref)
    where s.id = v_row.id;
  end if;

  if v_p ->> 'trialEndsAt' is not null and v_row.trial_ends_at is null then
    perform billing.record_trial_grants(p_org, p_ev.id);
  end if;
  outcome := 'applied';
end;
$$;

alter function billing.apply_subscription(billing.provider_events, uuid) owner to billing_owner;
revoke all on function billing.apply_subscription(billing.provider_events, uuid) from public, anon, authenticated, service_role;

-- private.pause_jobs_on_lapse of 20270105100000_partner_action_limits.sql, which paused every open vacancy. The free plan
-- of an employer now gives 3 vacancies, so as many open vacancies as the free plan of the organisation's type allows
-- stay open, the ones published first; the others are paused as before. A free plan without a limit keeps them all, one
-- that allows none keeps none.
create or replace function private.pause_jobs_on_lapse(p_org uuid) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('partner_responses:' || p_org::text, 0));
  perform pg_advisory_xact_lock(hashtextextended('candidate_submissions:' || p_org::text, 0));
  perform set_config('chara.actor_fn', 'pause_jobs_on_lapse', true);
  update public.jobs set status = 'paused'
  where organization_id = p_org and status = 'open' and deleted_at is null
    and id not in (
      select j.id from public.jobs j
      where j.organization_id = p_org and j.status = 'open' and j.deleted_at is null
      order by j.published_at nulls last, j.created_at, j.id
      limit (
        select l.limit_value from billing.plan_limits l
        join public.organizations o on l.plan_code = 'free_' || o.type::text
        where o.id = p_org and l.limit_key = 'active_jobs'
      )
    );
  perform set_config('chara.actor_fn', '', true);
  perform private.pause_requirements_on_lapse(p_org);
end;
$$;

-- The daily job of the free month, while plans can be bought (setting payments_available): nothing is announced or
-- ended before a company has a way to stay on its plan, and a free month that ran out meanwhile ends on the first run
-- after payments are switched on. Three days before the end the owner gets the trial_ending email, without an amount:
-- nothing is charged. A free month that has run out ends: the row is canceled and the organisation is treated as
-- after any ended subscription. Each ending runs in a block of its own, so one that fails is reported
-- (free_month_end_failed) and tried again the next day without holding back the others.
create function private.end_free_months() returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_sub record;
  v_count integer := 0;
begin
  if not coalesce((select (value #>> '{}')::boolean from private.settings where key = 'payments_available'), false) then
    return 0;
  end if;

  for v_sub in
    select s.organization_id, s.plan_code, p.name as plan_name, s.trial_ends_at
    from billing.subscriptions s
    join billing.plans p on p.code = s.plan_code
    where s.provider = 'none' and s.status = 'trialing'
      and (s.trial_ends_at at time zone 'utc')::date = (now() at time zone 'utc')::date + 3
  loop
    perform private.billing_notify_owner(v_sub.organization_id, 'trial_ending', jsonb_build_object(
      'trial_ends_at', v_sub.trial_ends_at, 'plan_code', v_sub.plan_code, 'plan_name', v_sub.plan_name
    ));
  end loop;

  for v_sub in
    select s.id, s.organization_id
    from billing.subscriptions s
    where s.provider = 'none' and s.status = 'trialing' and s.trial_ends_at <= now()
    order by s.trial_ends_at
  loop
    begin
      perform pg_advisory_xact_lock(hashtextextended('billing:' || v_sub.organization_id::text, 0));
      update billing.subscriptions s set status = 'canceled' where s.id = v_sub.id and s.status = 'trialing';
      if found then
        perform private.pause_jobs_on_lapse(v_sub.organization_id);
        perform private.billing_audit(
          'billing.free_month_ended', 'organization', v_sub.organization_id::text,
          jsonb_build_object('subscription_id', v_sub.id)
        );
        v_count := v_count + 1;
      end if;
    exception when others then
      perform private.raise_alert('free_month_end_failed', jsonb_build_object(
        'organization_id', v_sub.organization_id, 'subscription_id', v_sub.id, 'error', sqlerrm
      ));
    end;
  end loop;
  return v_count;
end;
$$;

revoke all on function private.end_free_months() from public, anon, authenticated, service_role;

select cron.schedule('end-free-months', '40 0 * * *', 'select private.end_free_months()');

-- get_dashboard_first_steps of 20261107100000_role_dashboards.sql: the free month is given, not chosen, so the step
-- "Choose a plan" stays open during it.
create or replace function public.get_dashboard_first_steps(p_organization_id uuid) returns table (
  vacancy_published boolean,
  team_invited boolean,
  plan_chosen boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or private.account_kind() is distinct from 'company' then
    raise exception 'CHARA_FORBIDDEN' using detail = 'company_account_required';
  end if;
  if not private.is_org_member(p_organization_id, 'admin') then
    return;
  end if;

  return query
  select
    exists (
      select 1 from public.jobs j
      where j.organization_id = p_organization_id and j.deleted_at is null and (j.published_at is not null or j.status <> 'draft')
    ),
    exists (
      select 1 from public.organization_invitations i
      where i.organization_id = p_organization_id and (i.accepted_at is not null or i.expires_at > now())
    )
      or exists (select 1 from public.organization_members m where m.organization_id = p_organization_id and m.role <> 'owner'),
    exists (
      select 1 from billing.subscriptions s
      where s.organization_id = p_organization_id and s.status in ('trialing', 'active', 'past_due') and s.provider <> 'none'
    );
end;
$$;

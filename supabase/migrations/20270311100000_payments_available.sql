-- Online payments switch: whether the payment provider is set up for this environment (deploy runbook step 3: the
-- BILLING_PROVIDER and Stripe secrets of the billing functions). While it is false (the default) the billing, checkout
-- and boost pages say that online payment is not available yet and offer no payment, and the web actions start none, so
-- no one meets a failing checkout. An administrator turns it on in the settings editor once the secrets are set.

insert into private.settings (key, value) values ('payments_available', 'false');

insert into private.setting_rules (key, value_type, min, max, label, release_feature) values
  ('payments_available', 'boolean', null, null, 'Online payments: the payment provider is set up, so plans and boosts can be bought', null);

-- get_public_settings of 20270309100000_workforce_corridors.sql with payments_available, which the billing, checkout and
-- boost pages read.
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
    'payments_available'
  ])
$$;

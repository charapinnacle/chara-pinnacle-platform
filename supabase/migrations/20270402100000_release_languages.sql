-- The pages in Lithuanian, Arabic, Polish, Czech and German besides English. The switch starts off: until an administrator
-- turns it on in the settings editor, a page in another language redirects to the same page in English, and the language
-- switcher, the hreflang links and the other languages in the sitemap stay out. The translations are reviewed by native
-- speakers before it goes on. The legal documents stay in English in every language.

insert into private.settings (key, value) values ('release_languages', 'false') on conflict (key) do nothing;

insert into private.setting_rules (key, value_type, min, max, label, release_feature) values
  ('release_languages', 'boolean', null, null, 'Languages: Lithuanian, Arabic, Polish, Czech and German pages', null)
on conflict (key) do nothing;

-- get_public_settings of 20270328100000_free_first_month.sql with release_languages, which the root layout and the
-- sitemap read.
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
    'payments_available', 'free_first_month', 'release_languages'
  ])
$$;

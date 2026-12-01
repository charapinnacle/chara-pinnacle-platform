-- New applications and Vacancy hidden by moderation concern vacancies, which only employers publish
-- (20261117100200_jobs_employer_only.sql), yet their kinds named no organisation type, so the settings of a recruitment
-- or staffing company offered them. notification_kind_catalogue and set_notification_preferences already keep a kind to
-- the organisation types it names; this names employer for the two.

update private.notification_kinds set organization_types = '{employer}' where kind in ('application_received', 'vacancy_hidden');

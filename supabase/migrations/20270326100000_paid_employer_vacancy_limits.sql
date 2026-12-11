-- Basic and Professional allow more open vacancies at a time: 10 and 30 (before: 3 and 15). The rows are seeded by
-- supabase/seeds/ref/plans.sql, which holds the new values for a rebuilt database; this changes the rows of a database
-- that already has them. A value an administrator has changed since is left as it is. The row trigger of
-- billing.plan_limits writes the audit row.
update billing.plan_limits set limit_value = 10
where plan_code = 'employer_starter' and limit_key = 'active_jobs' and limit_value = 3;

update billing.plan_limits set limit_value = 30
where plan_code = 'employer_professional' and limit_key = 'active_jobs' and limit_value = 15;

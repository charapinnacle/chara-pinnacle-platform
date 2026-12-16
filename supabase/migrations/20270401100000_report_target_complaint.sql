-- The report target complaint and the categories of a complaint that are not already report categories (Complaints and
-- Dispute Process). A new enum value cannot be used in the transaction that adds it, so they have a migration of their
-- own; 20270401100100_complaints.sql uses them.

alter type public.report_target_type add value 'complaint';
alter type public.report_category add value 'account_access';
alter type public.report_category add value 'billing_or_refund';
alter type public.report_category add value 'decision_challenge';
alter type public.report_category add value 'technical_problem';

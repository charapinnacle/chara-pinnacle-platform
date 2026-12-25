begin;
select plan(53);

\ir status_fixture.inc

-- Complaints (Complaints and Dispute Process): submit_complaint, the files and their bucket, the scan verdict, what staff
-- read and open, and the removal of a file with its report.

create function pg_temp.cargs(
  p_category text default 'billing_or_refund', p_details text default 'I was charged twice for the same plan this month.',
  p_outcome text default 'Refund the second charge.', p_good_faith boolean default true,
  p_incident date default current_date - 3, p_reference text default '  INV-2026-0042 ', p_files jsonb default '[]'
) returns text
language sql as $$
  select format(
    'p_category => %L, p_details => %L, p_requested_outcome => %L, p_good_faith => %L, p_incident_on => %L, p_related_reference => %L, p_files => %L',
    p_category, p_details, p_outcome, p_good_faith, p_incident, p_reference, p_files)
$$;

-- submit_complaint as p_user: 'ok' (the reference and the object names then in t.ref and t.files) or the refusal.
create function pg_temp.complain_as(p_user uuid, p_args text) returns text
language sql as $$
  select pg_temp.call_as(
    p_user, 'authenticated',
    format($f$select set_config('t.ref', r.reference, true), set_config('t.files', r.files::text, true) from public.submit_complaint(%s) r$f$, p_args),
    'aal1')
$$;

create function pg_temp.report_id(p_reference text) returns bigint language sql as $$ select substr(p_reference, 3)::bigint $$;

-- Structure and privileges
select ok(
  'complaint' = any (enum_range(null::public.report_target_type)::text[])
  and array['account_access', 'billing_or_refund', 'decision_challenge', 'technical_problem'] <@ enum_range(null::public.report_category)::text[],
  'a complaint is a kind of report, with the categories of a complaint'
);
select ok(
  (select relrowsecurity and relforcerowsecurity from pg_class where oid = 'public.complaint_files'::regclass)
  and (select array_agg(polname::text) from pg_policy where polrelid = 'public.complaint_files'::regclass) = array['complaint_files_select_own']
  and not has_table_privilege('authenticated', 'public.complaint_files', 'insert, update, delete')
  and not has_any_column_privilege('anon', 'public.complaint_files', 'select'),
  'complaint_files: RLS forced, one select policy for the complainant, and no write privilege for any API role'
);
select ok(
  (select prosecdef and proconfig = array['search_path=""'] from pg_proc where oid = 'public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb)'::regprocedure)
  and has_function_privilege('authenticated', 'public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb)', 'execute')
  and not has_function_privilege('anon', 'public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb)', 'execute')
  and not has_function_privilege('service_role', 'public.submit_complaint(public.report_category, text, text, boolean, date, text, jsonb)', 'execute'),
  'submit_complaint is a definer function with an empty search_path, for signed-in users only'
);
select ok(
  has_function_privilege('service_role', 'public.complaint_file_set_scan_status(uuid, text, text, text, bigint)', 'execute')
  and not has_function_privilege('authenticated', 'public.complaint_file_set_scan_status(uuid, text, text, text, bigint)', 'execute'),
  'only the service role records a scan verdict'
);
select is(
  (select public::text || ':' || file_size_limit || ':' || array_to_string(allowed_mime_types, ',') from storage.buckets where id = 'complaint-files'),
  'false:15728640:application/pdf,image/jpeg,image/png', 'the bucket is private and takes PDF, JPEG and PNG files of up to 15 MB'
);

-- Making a complaint
select is(
  pg_temp.call_as(null, 'anon', format('select * from public.submit_complaint(%s)', pg_temp.cargs()), 'aal1'),
  '42501|permission denied for function submit_complaint|', 'a visitor cannot complain: complaints need an account'
);
select is(
  pg_temp.complain_as(:'wa', pg_temp.cargs(p_files => '[{"name": "Receipt.png", "mime": "image/png", "size": 2048}, {"name": "Bank_statement.pdf", "mime": "application/pdf", "size": 4096}]')),
  'ok', 'a signed-in candidate complains with two files'
);
select current_setting('t.ref') as ref1, current_setting('t.files') as files1 \gset
select pg_temp.report_id(:'ref1') as rid1 \gset
insert into public.reports (target_type, content_path, category, details, good_faith_confirmed)
values ('content', '/en', 'other', 'A report of a page, not a complaint.', true) returning id as page_report \gset
select matches(:'ref1'::text, '^R-[0-9]{6}$', 'and gets a reference number');
select is(
  (select array_agg(regexp_replace(p, '^[0-9a-f-]{36}/[0-9a-f-]{36}/', '<user>/<file>/')) from jsonb_array_elements_text(:'files1'::jsonb) p),
  array['<user>/<file>/Receipt.png', '<user>/<file>/Bank_statement.pdf'],
  'and the object names of the files, in the order sent'
);
select ok(
  (select bool_and(p like :'wa' || '/%') from jsonb_array_elements_text(:'files1'::jsonb) p),
  'each in the complainant''s folder'
);
select is(
  (select format('%s|%s|%s|%s|%s|%s|%s|%s', target_type, category, reporter_user_id = :'wa', status, incident_on = current_date - 3,
                 requested_outcome, related_reference, due_at is not null)
   from public.reports where id = :rid1),
  'complaint|billing_or_refund|t|new|t|Refund the second charge.|INV-2026-0042|t',
  'the report holds the category, the complainant, the date, the outcome asked for and the trimmed reference, and is due'
);
select is(
  (select string_agg(format('%s:%s:%s:%s', file_name, mime, size_bytes, scan_status), ',' order by file_name) from public.complaint_files where report_id = :rid1),
  'Bank_statement.pdf:application/pdf:4096:pending,Receipt.png:image/png:2048:pending', 'a pending row per file'
);
select is(
  (select format('%s|%s|%s', metadata ->> 'target_type', metadata ->> 'category', metadata ->> 'files') from audit.log
   where action = 'report.submitted' and entity_id = :'rid1'),
  'complaint|billing_or_refund|2', 'one audit row with the kind, the category and the number of files'
);
select ok(
  (select metadata::text !~ 'charged twice|Refund|INV-2026|Receipt' from audit.log where action = 'report.submitted' and entity_id = :'rid1'),
  'and never the text, the outcome, the reference or a file name'
);
select is(
  pg_temp.complain_as(:'wa', pg_temp.cargs(p_reference => '   ', p_incident => null)), 'ok',
  'a complaint without a date or a reference is accepted'
);
select is(
  (select format('%s|%s', incident_on is null, related_reference is null) from public.reports where id = pg_temp.report_id(current_setting('t.ref'))),
  't|t', 'and stores neither'
);

-- Refusals, each writing nothing
select (select count(*) from public.reports) as reports_before \gset
select is(pg_temp.complain_as(:'wa', pg_temp.cargs(p_details => 'Too short, 19 chrs.')), 'P0001|CHARA_INVALID_INPUT|details', 'a text under 20 characters');
select is(pg_temp.complain_as(:'wa', pg_temp.cargs(p_outcome => 'Fix')), 'P0001|CHARA_INVALID_INPUT|outcome', 'an outcome under 5 characters');
select is(pg_temp.complain_as(:'wa', pg_temp.cargs(p_reference => repeat('x', 301))), 'P0001|CHARA_INVALID_INPUT|reference', 'a reference over 300 characters');
select is(pg_temp.complain_as(:'wa', pg_temp.cargs(p_incident => current_date + 5)), 'P0001|CHARA_INVALID_INPUT|incident_on', 'a date in the future');
select is(pg_temp.complain_as(:'wa', pg_temp.cargs(p_good_faith => false)), 'P0001|CHARA_INVALID_INPUT|good_faith', 'without good faith');
select is(
  pg_temp.complain_as(:'wa', pg_temp.cargs(p_files => (select jsonb_agg(jsonb_build_object('name', 'f' || n || '.pdf', 'mime', 'application/pdf', 'size', 10)) from generate_series(1, 4) n))),
  'P0001|CHARA_INVALID_INPUT|files', 'four files'
);
select is(
  (select string_agg(pg_temp.complain_as(:'wa', pg_temp.cargs(p_files => jsonb_build_array(f))), ',')
   from unnest(array[
     '{"name": "../etc.pdf", "mime": "application/pdf", "size": 10}', '{"name": "..", "mime": "application/pdf", "size": 10}',
     '{"name": "notes.txt", "mime": "text/plain", "size": 10}', '{"name": "a.pdf", "mime": "application/pdf", "size": 0}',
     '{"name": "a.pdf", "mime": "application/pdf", "size": 15728641}', '{"name": "a.pdf", "mime": "application/pdf", "size": "ten"}',
     '"a.pdf"'
   ]::jsonb[]) f),
  rtrim(repeat('P0001|CHARA_INVALID_INPUT|file,', 7), ','),
  'a file with a path in its name, a dot name, another type, an empty or oversized file, a size that is not a number, or a bare name'
);
select is((select count(*) from public.reports), :reports_before::bigint, 'none of them stored a report');

-- At most five complaints a day per account
select is(
  (select string_agg(pg_temp.complain_as(:'wa', pg_temp.cargs()), ',') from generate_series(1, 4)),
  'ok,ok,ok,P0001|CHARA_RATE_LIMITED|', 'the sixth complaint of the day is refused'
);
select is(pg_temp.complain_as(:'wb', pg_temp.cargs()), 'ok', 'another account is not held up');

-- The complainant's own rows, and the bucket
select is(
  (pg_temp.json_as(:'wa', format('select scan_status from public.complaint_files where report_id = %s', :rid1)) -> 0 ->> 'scan_status'),
  'pending', 'the complainant reads the state of their own files'
);
select is(
  pg_temp.json_as(:'wb', format('select id from public.complaint_files where report_id = %s', :rid1)), '[]'::jsonb,
  'and nobody else does'
);
select :'files1'::jsonb ->> 0 as path1, :'files1'::jsonb ->> 1 as path2 \gset
select is(
  pg_temp.call_as(:'wb', 'authenticated', format($$insert into storage.objects (bucket_id, name) values ('complaint-files', %L)$$, :'path1'), 'aal1'),
  '42501|new row violates row-level security policy for table "objects"|', 'another user cannot upload at the name of a complaint file'
);
select is(
  pg_temp.call_as(:'wa', 'authenticated', format($$insert into storage.objects (bucket_id, name) values ('complaint-files', %L)$$, :'wa' || '/' || gen_random_uuid() || '/Other.pdf'), 'aal1'),
  '42501|new row violates row-level security policy for table "objects"|', 'nor the complainant at a name no row waits for'
);
select is(
  pg_temp.call_as(:'wa', 'authenticated', format($$insert into storage.objects (bucket_id, name) values ('complaint-files', %L)$$, :'path1'), 'aal1'),
  'ok', 'the complainant uploads at the name of a pending file'
);

-- The scan verdict
select split_part(:'path1', '/', 2) as file1, split_part(:'path2', '/', 2) as file2 \gset
select is(
  public.complaint_file_set_scan_status(:'file1', :'path1', 'skipped', 'image/png', 2048), 'skipped',
  'a file whose type and size match the row is recorded as checked'
);
select is(
  public.complaint_file_set_scan_status(:'file1', :'path1', 'rejected', 'image/png', 2048), 'skipped',
  'a repeat leaves it as it is'
);
select is(
  public.complaint_file_set_scan_status(:'file2', :'path2', 'skipped', 'application/pdf', 999), 'rejected',
  'a file whose size is not the one declared is rejected'
);
select throws_ok(
  format('select public.complaint_file_set_scan_status(%L, %L, %L, null, null)', gen_random_uuid(), :'path1', 'clean'), 'P0002', null,
  'an unknown file is not found'
);

-- Staff
select is(
  (pg_temp.json_as(:'st_trust', format('select requested_outcome, related_reference, files from public.admin_get_complaint(%s)', :rid1), 'aal2') -> 0)
    #>> '{}',
  (jsonb_build_object('requested_outcome', 'Refund the second charge.', 'related_reference', 'INV-2026-0042', 'files',
     (select jsonb_agg(jsonb_build_object('id', id, 'file_name', file_name, 'size_bytes', size_bytes, 'scan_status', scan_status) order by created_at, file_name)
      from public.complaint_files where report_id = :rid1)))::text,
  'Trust & Safety read what the complaint adds: the outcome, the reference and the files with their state'
);
select is(
  pg_temp.json_as(:'wa', format('select * from public.admin_get_complaint(%s)', :rid1), 'aal2'), to_jsonb('P0001|CHARA_FORBIDDEN|'::text),
  'the complainant cannot read it as staff'
);
select is(
  pg_temp.json_as(:'st_admin', format('select * from public.admin_get_complaint(%s)', :page_report), 'aal2') #>> '{}',
  'P0002|CHARA_NOT_FOUND|', 'another kind of report has no complaint'
);
select ok(
  (pg_temp.json_as(:'st_trust', $$select id from public.admin_list_reports(p_type => 'complaint', p_limit => 100)$$, 'aal2') @> jsonb_build_array(jsonb_build_object('id', :rid1))),
  'complaints are in the queue, filtered by their kind'
);
select is(
  (pg_temp.json_as(:'wa', 'select target_label, category from public.list_my_reports()') -> -1),
  jsonb_build_object('target_label', 'Complaint', 'category', 'billing_or_refund'),
  'the complainant follows the complaint on My reports'
);
select is(
  pg_temp.json_as(:'st_trust', format('select * from public.complaint_file_access_grant(%L)', :'file2'), 'aal2') #>> '{}',
  'P0001|CHARA_DOCUMENT_NOT_SCANNED|', 'a rejected file is never opened'
);
select is(
  pg_temp.json_as(:'st_trust', format('select * from public.complaint_file_access_grant(%L)', :'file1'), 'aal1') #>> '{}',
  'P0001|CHARA_FORBIDDEN|aal2_required', 'staff open a file only at aal2'
);
select is(
  pg_temp.json_as(:'wa', format('select * from public.complaint_file_access_grant(%L)', :'file1'), 'aal2') #>> '{}',
  'P0001|CHARA_FORBIDDEN|', 'and the complainant does not go through the staff broker'
);
select is(
  pg_temp.json_as(:'st_trust', format('select * from public.complaint_file_access_grant(%L)', :'file1'), 'aal2') -> 0,
  jsonb_build_object('bucket_id', 'complaint-files', 'object_path', :'path1', 'file_name', 'Receipt.png'),
  'Trust & Safety open a checked file: the broker names the object for document-url to sign'
);
select is(
  (select format('%s|%s|%s', actor_id = :'st_trust', entity_id, metadata ->> 'file_id') from audit.log where action = 'complaint_file.opened' and entity_id = :'rid1'),
  format('t|%s|%s', :rid1, :'file1'), 'and the opening is audited'
);
select is(
  pg_temp.call_as(:'st_trust', 'authenticated', format($$select public.admin_set_report_status(%s, 'actioned', 'We refunded the second charge.')$$, :rid1), 'aal2'),
  'ok', 'Trust & Safety close a complaint with a note'
);

-- The table's own rules
select throws_ok(
  $$insert into public.reports (target_type, content_path, category, details, good_faith_confirmed, requested_outcome) values ('content', '/en', 'other', 'Twenty characters or more of text.', true, 'An outcome')$$,
  '23514', null, 'only a complaint asks for an outcome'
);
select throws_ok(
  format($$insert into public.reports (target_type, category, details, good_faith_confirmed, reporter_user_id) values ('complaint', 'other', 'Twenty characters or more of text.', true, %L)$$, :'wa'),
  '23514', null, 'and a complaint always does'
);

-- A file goes with its report, and its object is queued for removal
delete from public.reports where id = :rid1;
select is(
  (select format('%s|%s', (select count(*) from public.complaint_files where report_id = :rid1),
     (select string_agg(message ->> 'action' || ':' || (message ->> 'user_id' = :'wa') || ':' || (message ->> 'bucket_id') || ':' || (message ->> 'path' = :'path1'), ',')
      from pgmq.q_account_ops where message ->> 'bucket_id' = 'complaint-files'))),
  '0|delete_object:true:complaint-files:true', 'the uploaded file is queued for account-ops, the one never uploaded is not'
);

-- The copy of a user's own data holds the complaint, and an erasure takes its files
insert into public.reports (target_type, category, details, good_faith_confirmed, reporter_user_id, incident_on, requested_outcome, related_reference)
values ('complaint', 'technical_problem', 'The upload page stays empty on my phone.', true, :'wb', current_date - 3, 'Please repair the page.', 'Passport page')
returning id as rid_erased \gset
insert into public.complaint_files (id, report_id, storage_path, file_name, mime, size_bytes)
values ('00000000-0000-0000-0000-0000000247e1', :rid_erased, :'wb' || '/00000000-0000-0000-0000-0000000247e1/Screen.png', 'Screen.png', 'image/png', 10);
insert into storage.objects (bucket_id, name) values ('complaint-files', :'wb' || '/00000000-0000-0000-0000-0000000247e1/Screen.png');
insert into public.data_export_requests (user_id) values (:'wb') returning id as export_wb \gset
select is(
  (select jsonb_agg(r - 'reported_at' - 'closed_at' - 'reference') from jsonb_array_elements(public.account_ops_export_data(:'export_wb') #> '{sections,reports}') r
   where r ->> 'category' = 'technical_problem'),
  jsonb_build_array(jsonb_build_object('about', 'complaint', 'category', 'technical_problem', 'details', 'The upload page stays empty on my phone.',
    'status', 'new', 'happened_on', current_date - 3, 'outcome_requested', 'Please repair the page.', 'related_reference', 'Passport page',
    'files', jsonb_build_array('Screen.png'))),
  'the copy of the data holds the complaint with its date, outcome, reference and file names'
);
update public.profiles set deleted_at = now() - interval '31 days' where id = :'wb';
select is(pg_temp.call_as(null, 'service_role', format('select public.erase_user(%L)', :'wb')), 'ok', 'the complainant is erased');
select is(
  (select format('%s|%s|%s', reporter_user_id is distinct from :'wb', details, (select count(*) from public.complaint_files where report_id = :rid_erased))
   from public.reports where id = :rid_erased),
  't|The upload page stays empty on my phone.|0', 'the complaint stays under the pseudonym, without its files'
);
select is(
  (select count(*) from pgmq.q_account_ops where message ->> 'user_id' = :'wb' and message ->> 'bucket_id' = 'complaint-files'), 0::bigint,
  'and no job names the erased account: account-ops empties its folder in the same erasure'
);

select * from finish();
rollback;

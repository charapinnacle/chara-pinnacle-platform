import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/retention-policies.lt";
import ar from "#translations/admin/retention-policies.ar";
import pl from "#translations/admin/retention-policies.pl";
import cs from "#translations/admin/retention-policies.cs";
import de from "#translations/admin/retention-policies.de";

// The name and the description of each retention period of private.retention_policies, by entity. English pages read the
// row itself; the English here is the text the translations follow. A period a later migration adds without a translation
// here keeps the English label and description of its row.
export const en = {
  document_access_log: {
    label: "Document access log",
    description: "Days a record of who opened a candidate document is kept.",
  },
  notifications: {
    label: "Notifications",
    description: "Days a notification and its email record are kept after they were created.",
  },
  billing_provider_events: {
    label: "Payment provider events",
    description: "Days the messages received from the payment provider are kept.",
  },
  security_events: {
    label: "Security events",
    description: "Days a security event, such as a refused request, is kept.",
  },
  audit_log: {
    label: "Audit log",
    description: "Days an audit record is kept: six years of legal record keeping, changed by a reviewed migration only.",
  },
  organization_invitations: {
    label: "Company invitations",
    description: "Days an invitation is kept after it was accepted or expired.",
  },
  deleted_worker_documents: {
    label: "Deleted candidate documents",
    description: "Days the record of a document a candidate deleted is kept once its file is gone.",
  },
  login_failures: {
    label: "Failed sign-in counters",
    description: "Days a failed sign-in counter is kept after its last failure.",
  },
  cron_job_run_details: {
    label: "Scheduler history",
    description: "Days the history of the scheduled jobs is kept.",
  },
  account_ops_archive: {
    label: "Failed account jobs",
    description: "Days a failed account job is kept for review.",
  },
  closed_reports: {
    label: "Closed reports",
    description: "Days a report is kept after it was actioned or dismissed.",
  },
  inactive_worker_data: {
    label: "Inactive candidate accounts",
    description: "Days without activity after which a candidate account is put up for deletion: changed by a reviewed migration only.",
  },
  saved_jobs: {
    label: "Saved vacancies",
    description: "Days a saved vacancy is kept after the vacancy was closed, filled or deleted.",
  },
  conversations: {
    label: "Conversations",
    description: "Days a conversation, with its messages, is kept after its last message (24 months, decision 5.4). A conversation with a message under an open report waits for the report.",
  },
  partner_responses: {
    label: "Partner responses",
    description: "Days a partner response, with its versions and supporting documents, is kept after its requirement was closed or filled.",
  },
  candidate_submissions: {
    label: "Candidate submissions",
    description: "Days a candidate submission, with its passport share and history, is kept after its requirement was closed or filled, or after it was withdrawn, declined or expired.",
  },
  closed_requirements: {
    label: "Closed requirements",
    description: "Days a workforce requirement, with its invitations, responses and submissions, is kept after it was closed or filled.",
  },
  contact_requests: {
    label: "Contact requests",
    description: "Days a contact request is kept after it was accepted, withdrawn or expired, or after it was sent while it is pending. An accepted request stays while its conversation does. Never less than the days in which the company may not ask again.",
  },
  licence_evidence: {
    label: "Replaced licence evidence",
    description: "Days a licence evidence file is kept after it was replaced or its entry was removed.",
  },
  partner_document_access_log: {
    label: "Licence evidence access log",
    description: "Days a record of who opened the licence evidence of a partner is kept.",
  },
  profile_view_events: {
    label: "Profile view events",
    description: "Days the record that a company viewed a partner profile is kept. Only the daily counts built from it are shown.",
  },
  org_analytics: {
    label: "Company analytics",
    description: "Days the daily counts of company analytics, such as profile views, are kept.",
  },
  partner_searches: {
    label: "Partner search statistics",
    description: "Days the record of a Find Partners search (filters used, destination, number of results; nothing personal) is kept.",
  },
  closed_appeals: {
    label: "Decided appeals",
    description: "Days a decided appeal against a moderation decision (grounds, outcome and reasons) is kept after its decision.",
  },
  data_exports: {
    label: "Data exports",
    description: "Days a copy of a user's data stays downloadable after it is ready; the file and the request are then deleted.",
  },
  job_order_metrics: {
    label: "Job order statistics",
    description: "Days the weekly record of partners using the job orders and of refused responses (counts per company; nothing personal) is kept.",
  },
  worker_search_log: {
    label: "Find Workers search log",
    description: "Days the record of a Find Workers search (organisation, user, the names of the filters used and the number of results; no worker data) is kept.",
  },
  contact_request_declines: {
    label: "Declined contact requests",
    description: "Days a declined contact request is kept after the worker's answer. Never less than the days in which the company may not ask again.",
  },
  saved_worker_cards: {
    label: "Saved Find Workers cards",
    description: "Days a card an organisation saved is kept once the worker no longer shows it in Find Workers, counted from the saving or from the worker hiding the card, whichever is later.",
  },
  match_runs: {
    label: "CHARA Match runs",
    description: "Days a CHARA Match run of an employer (what was asked, the summary and the matches with their reasons) is kept.",
  },
};

export const retentionPolicyMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./retention-policies.lt"),
  ar: () => import("./retention-policies.ar"),
  pl: () => import("./retention-policies.pl"),
  cs: () => import("./retention-policies.cs"),
  de: () => import("./retention-policies.de"),
});

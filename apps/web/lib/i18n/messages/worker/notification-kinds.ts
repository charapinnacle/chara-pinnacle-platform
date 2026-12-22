import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/notification-kinds.lt";
import ar from "#translations/worker/notification-kinds.ar";
import pl from "#translations/worker/notification-kinds.pl";
import cs from "#translations/worker/notification-kinds.cs";
import de from "#translations/worker/notification-kinds.de";

// The names of the notification kinds on the settings page. English is the label of private.notification_kinds, which
// stays the source: the page shows the database's label in English and for a kind not listed here.
export const en = {
  application_received: "New applications",
  status_changed: "Application updates",
  vacancy_hidden: "Vacancy hidden by moderation",
  trial_ending: "Trial ending",
  payment_failed: "Failed payments",
  legal_version: "New versions of legal documents",
  mfa_reset: "Two-step verification reset",
  deletion_requested: "Account deletion requested",
  deletion_completed: "Account deletion completed",
  erasure_paused: "Erasure paused by a legal hold",
  member_invitation: "Team invitations",
  account_suspended: "Account suspended",
  account_reinstated: "Account reinstated",
  account_exists: "Sign-up with your email address",
  partner_approved: "Company listed after review",
  partner_info_requested: "More information requested for the review",
  partner_declined: "Company not listed after review",
  licence_expiring: "Licence expiry reminders",
  partner_licence_expired: "Expired licences",
  listing_confirmation_due: "Availability confirmation reminders",
  followed_company_activity: "New openings from companies you follow",
  moderation_decision: "Moderation decisions",
  data_export_ready: "Data exports",
  requirement_closing_soon: "Workforce requirement closing reminders",
  job_order_match: "New job orders that fit",
  invitation_received: "Invitations to workforce requirements",
  invitation_withdrawn: "Withdrawn invitations",
  requirement_changed: "Changes to workforce requirements you are invited to or responded to",
  requirement_closed: "Closed workforce requirements you are invited to or responded to",
  response_received: "Responses to your workforce requirements",
  response_withdrawn: "Withdrawn responses to your workforce requirements",
  response_decided: "Decisions on your responses to workforce requirements",
  submission_request: "Requests to submit you for a job",
  submission_request_signup: "Invitations to create an account for a submission request",
  submission_approved: "Candidates who approved a submission",
  submission_withdrawn: "Candidates who withdrew a submission",
  submission_stage_changed: "Stage changes of the candidates you submitted",
  new_message: "New messages",
  visibility_confirmation: "Yearly confirmation of your Find Workers card",
  contact_request_received: "Contact requests from companies",
  contact_request_decided: "Answers to your contact requests",
  inquiry_received: "Inquiries from employers and partners",
  workforce_request_received: "Workforce requests from employers",
  job_invitation: "Invitations to apply",
};

export const notificationKindMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./notification-kinds.lt"),
  ar: () => import("./notification-kinds.ar"),
  pl: () => import("./notification-kinds.pl"),
  cs: () => import("./notification-kinds.cs"),
  de: () => import("./notification-kinds.de"),
});

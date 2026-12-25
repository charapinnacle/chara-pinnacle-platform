import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/report-decision.lt";
import ar from "#translations/admin/report-decision.ar";
import pl from "#translations/admin/report-decision.pl";
import cs from "#translations/admin/report-decision.cs";
import de from "#translations/admin/report-decision.de";

// The client side of a report's page: the decision dialog, the audited opening of a reported message and the files of a
// complaint.
export const en = {
  words: {
    in_review: { open: "Mark in review", title: "Put the report in review", confirm: "Mark in review", done: "The report is in review" },
    actioned: { open: "Mark actioned", title: "Mark the report actioned", confirm: "Mark actioned", done: "The report is marked actioned" },
    dismissed: { open: "Dismiss", title: "Dismiss the report", confirm: "Dismiss report", done: "The report is dismissed" },
    hide: { open: "Hide", title: "Hide", confirm: "Hide", done: "Hidden. The report is actioned" },
    hide_in_effect: {
      open: "Hide (already hidden)",
      title: "Close the report: already hidden",
      confirm: "Close as actioned",
      done: "The report is actioned. The item was already hidden",
    },
    suspend_organization: {
      open: "Suspend organisation",
      title: "Suspend the organisation",
      confirm: "Suspend organisation",
      done: "The organisation is suspended. The report is actioned",
    },
    suspend_in_effect: {
      open: "Suspend organisation (already suspended)",
      title: "Close the report: already suspended",
      confirm: "Close as actioned",
      done: "The report is actioned. The organisation was already suspended",
    },
    dismiss: { open: "Dismiss", title: "Dismiss the report", confirm: "Dismiss report", done: "The report is dismissed" },
  },
  inReviewAudience: "It is kept in the audit record; the reporter does not read it.",
  affectedAudience: "The owner and administrators of the organisation are sent it with the appeal route.",
  reporterReads: (reference: string) => `The reporter reads it with the outcome under My reports (${reference}).`,
  reporterVisitor: "The reporter is not an account, so it is kept in the record.",
  reasonHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used.`,
  reason: "Reason",
  statementOfReasons: "Statement of reasons",
  note: "Note",
  organisation: "Organisation",
  failure: "The decision was not saved",
  reported: {
    message: {
      intro: "Only the Trust & Safety Administrator who put this report in review can read the message and the ten around it. Every opening is recorded.",
      button: "Show the reported message",
      heading: "The reported message in its conversation",
      marker: "Reported message",
    },
    contact_request: {
      intro: "Only the Trust & Safety Administrator who put this report in review can read the contact request. Every opening is recorded.",
      button: "Show the reported contact request",
      heading: "The reported contact request",
      marker: "Reported contact request",
    },
  },
  openFailure: "It could not be opened",
  candidate: "Candidate",
  formerMember: (organization: string) => `Former member, ${organization}`,
  member: (name: string, organization: string) => `${name}, ${organization}`,
  memberOf: (organization: string) => `A member of ${organization}`,
  fileFailure: "Could not open the file",
  fileOpening: "The file is opening",
  open: "Open",
};

export const reportDecisionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./report-decision.lt"),
  ar: () => import("./report-decision.ar"),
  pl: () => import("./report-decision.pl"),
  cs: () => import("./report-decision.cs"),
  de: () => import("./report-decision.de"),
});

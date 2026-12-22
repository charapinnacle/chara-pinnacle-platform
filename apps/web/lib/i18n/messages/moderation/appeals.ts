import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/moderation/appeals.lt";
import ar from "#translations/moderation/appeals.ar";
import pl from "#translations/moderation/appeals.pl";
import cs from "#translations/moderation/appeals.cs";
import de from "#translations/moderation/appeals.de";

// The moderation decisions on a member's organisations and their appeals (/appeals), the appeal dialog, its checks and
// the refusals of the appeal action.
export const en = {
  listTitle: "Moderation decisions",
  listDescription: "Decisions of our moderators about your organisations, with their reasons. An owner or admin can appeal each one.",
  emptyTitle: "No moderation decisions",
  emptyDescription: "Nothing of your organisations has been hidden or suspended.",
  canBeAppealedUntil: (date: string) => `Can be appealed until ${date}`,
  decidedOn: (date: string) => `Decided on ${date}`,
  noLongerInEffect: "No longer in effect",
  detailTitle: "Moderation decision",
  theDecision: "The decision",
  about: "About",
  organisation: "Organisation",
  decidedOnLabel: "Decided on",
  statementOfReasons: "Statement of reasons",
  appeal: "Appeal",
  statuses: { open: "Appeal under review", upheld: "Decision upheld", restored: "Decision reversed" },
  decisions: {
    content_hidden: "Partner profile hidden",
    job_hidden: "Vacancy hidden",
    organization_suspended: "Organisation suspended",
  },
  hidden: {
    job: "Vacancy hidden",
    organization: "Organisation hidden",
    requirement: "Workforce requirement hidden",
    partner_response: "Response hidden",
    candidate_submission: "Candidate submission hidden",
    message: "Message hidden",
    contact_request: "Contact request hidden",
  },
  targets: {
    partner_profile: "Partner profile",
    job: "Vacancy",
    organization: "Organisation",
    requirement: "Workforce requirement",
    partner_response: "Response",
    candidate_submission: "Candidate submission",
    message: "Message",
    contact_request: "Contact request",
  },
  sentOn: (lodged: string, due: string) =>
    `Appeal sent on ${lodged}. A moderator who did not take the decision reviews it; we aim to decide by ${due}.`,
  appealDecidedOn: (date: string) => `The appeal was decided on ${date}.`,
  appealDecided: "The appeal was decided.",
  reasonsForOutcome: "Reasons for the outcome",
  yourGrounds: "Your grounds",
  mistake: (date: string) => `If you think this was a mistake, you can appeal until ${date}.`,
  notInEffect: "This decision is no longer in effect.",
  windowEnded: (date: string) => `The time to appeal this decision ended on ${date}.`,
  whoMessage: (organization: string | null, date: string) =>
    `The member who sent the message, or the owner or an admin of ${organization ?? "the company"}, can appeal this decision until ${date}.`,
  whoOrganisation: (organization: string | null, date: string) =>
    `The owner or an admin of ${organization ?? "the company"} can appeal this decision until ${date}.`,
  dialogTitle: "Appeal the decision",
  failure: "The appeal was not sent",
  sent: "Your appeal was sent. It is under review.",
  reviewNote: (days: number, count: string) =>
    `A moderator who did not take the decision reviews your appeal. We aim to decide within ${count} ${plural("en", days, { one: "day", other: "days" })} and tell you the outcome with our reasons.`,
  grounds: "Grounds",
  groundsDescription: (min: number, max: number, count: string) =>
    `Required, ${min} to ${max} characters. ${count} used. Say why you think the decision is wrong.`,
  cancel: "Cancel",
  send: "Send appeal",
  enterGrounds: "Enter your grounds.",
  groundsAtLeast: (min: number) => `Give grounds of at least ${min} characters.`,
  groundsAtMost: (max: number) => `The grounds can have at most ${max} characters`,
  alreadyAppealed: "This decision has already been appealed. Reload the page to see the appeal.",
  windowClosed: "The time to appeal this decision has ended.",
  nothingToAppeal: "This decision is no longer in effect, so there is nothing to appeal. Reload the page.",
  groundsRange: (min: number, max: number) => `Give grounds of ${min} to ${max} characters.`,
  notOpen: "Appeals are not open at the moment.",
  ownerOrAdminOnly: "Only the owner or an admin of the organisation can appeal.",
  decisionGone: "This decision no longer exists.",
};

export const appealMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./appeals.lt"),
  ar: () => import("./appeals.ar"),
  pl: () => import("./appeals.pl"),
  cs: () => import("./appeals.cs"),
  de: () => import("./appeals.de"),
});

import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/response-pages.lt";
import ar from "#translations/network/response-pages.ar";
import pl from "#translations/network/response-pages.pl";
import cs from "#translations/network/response-pages.cs";
import de from "#translations/network/response-pages.de";

// The pages of responses: the partner's list, one response and its edit; the employer's responses to a requirement, one
// of them and the comparison.
export const en = {
  responses: "Responses",
  response: "Response",
  changeResponse: "Change response",
  compareResponses: "Compare responses",
  requirements: "Workforce requirements",
  change: "Change",
  compare: "Compare",
  myResponsesIntro: "The responses your company sent to job orders and invitations, newest first. Open one to read, change or withdraw it.",
  hiddenEffect: "The employer no longer sees it and cannot decide on it",
  status: "Status",
  version: (version: number) => `Version ${formatCount(version, "en")}`,
  partnerNextSteps: {
    submitted: "The employer has your response. You can change or withdraw it until the employer decides.",
    updated: "The employer has your response and sees that you changed it. You can change or withdraw it until the employer decides.",
    withdrawn: "You withdrew this response. It still counts against this month's responses and cannot be sent again.",
    shortlisted: "The employer shortlisted your response, so it can no longer be changed or withdrawn. The employer may still select or decline it.",
    selected: "The employer selected your company for this requirement, so the response can no longer be changed or withdrawn.",
    declined: "The employer declined your response. This decision is final.",
  },
  employerNextSteps: {
    submitted: "Read the proposal and its documents.",
    updated: "Read the proposal and its documents. The history shows what the partner changed.",
    withdrawn: "The partner withdrew this response.",
    shortlisted: "You shortlisted this response. Select or decline it when you have decided.",
    selected: "You selected this partner. It can submit candidates for this requirement.",
    declined: "You declined this response.",
  },
  withdrawnWithReason: (date: string, reason: string) => `Withdrawn <time>${date}</time>. Your reason: ${reason}`,
  decidedOn: (date: string) => `Decided <time>${date}</time>.`,
  decidedOnSubmissions: (date: string) =>
    `Decided <time>${date}</time>. The employer allows your company to submit candidates for this requirement.`,
  noteFromEmployer: (note: string) => `Note from the employer: ${note}`,
  submitCandidate: "Submit a candidate",
  seeCandidates: "See your candidates",
  requirementIs: {
    draft: "The requirement is draft at the moment.",
    open: "The requirement is open at the moment.",
    paused: "The requirement is paused at the moment.",
    closed: "The requirement is closed at the moment.",
    filled: "The requirement is filled at the moment.",
  },
  stillChangeOrWithdraw: "You can still change or withdraw your response.",
  stillWithdraw: "You can still withdraw your response.",
  documentsNotLoaded: "The documents could not be loaded. Reload the page to try again.",
  changesTitle: "Changes to the requirement since you responded",
  changesIntro: "The employer's saved changes to the requirement since your response, with the values before and after.",
  changesEmpty: "The employer has not changed the requirement since you responded.",
  seeInvitation: "See the invitation",
  seeJobOrder: "See the job order",
  editTitle: "Change your response",
  editIntro: "Saving a change writes a new version; the employer sees that your response was updated and can read every version.",
  requirementResponsesIntro: (title: string) =>
    `The responses of recruitment and staffing companies to ${title}, oldest first. Open one to read the proposal, its documents and what changed.`,
  compareIntro: (title: string) =>
    `Every response to ${title} on the same rows. Shortlisting or selecting a partner shows it your company's name; a selected partner can submit candidates.`,
  compareEmpty: "Invite partners, or wait for partners that see this requirement on the job order marketplace.",
  notDecidable: {
    draft: "This requirement is a draft, so its responses can no longer be decided.",
    open: "This requirement is open, so its responses can no longer be decided.",
    paused: "This requirement is paused, so its responses can no longer be decided.",
    closed: "This requirement is closed, so its responses can no longer be decided.",
    filled: "This requirement is filled, so its responses can no longer be decided.",
  },
  membersCompare: "The owner and admins of your company shortlist, select and decline responses.",
  partner: "Partner",
  partnerProfile: "See the partner profile",
  statusOn: (status: string, date: string) => `${status} <time>${date}</time>`,
  statusOnSubmissions: (status: string, date: string) => `${status} <time>${date}</time>. You allowed this partner to submit candidates.`,
  yourNote: (note: string) => `Your note to the partner: ${note}`,
  noNote: "No note to the partner.",
  compareWithOthers: "Compare with the other responses",
  report: "Report this response",
};

export const responsePageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-pages.lt"),
  ar: () => import("./response-pages.ar"),
  pl: () => import("./response-pages.pl"),
  cs: () => import("./response-pages.cs"),
  de: () => import("./response-pages.de"),
});


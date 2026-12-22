import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-answer.lt";
import ar from "#translations/network/submission-answer.ar";
import pl from "#translations/network/submission-answer.pl";
import cs from "#translations/network/submission-answer.cs";
import de from "#translations/network/submission-answer.de";

// The candidate's answers to a submission request: the approval form with what is shared and the consent (its link to the
// sharing notice in a <link> tag), declining the request and withdrawing an approved submission.
export const en = {
  notApproved: "The request was not approved",
  approved: "Request approved",
  canNowRead: (recipient: string) => `${recipient} can now read your profile.`,
  employerCanNowRead: "the employer can now read your profile.",
  whatShared: "What will be shared",
  sharedProfile: "Your profile: name, country, occupation, experience, skills, languages, availability and work authorisations",
  sharedDocuments: "Only the documents you select below",
  notShared: "Your email address and your other documents are not shared.",
  documentsLegend: "Documents to share (optional)",
  noDocuments: "You have no documents yet. You can still approve, or <link>add documents first</link>.",
  consent: (recipient: string) =>
    `I agree to share my profile and the selected documents with ${recipient} for this submission, as the <link>sharing notice</link> describes`,
  consentEmployer:
    "I agree to share my profile and the selected documents with the employer for this submission, as the <link>sharing notice</link> describes",
  approving: "Approving",
  approveAndShare: "Approve and share",
  cancel: "Cancel",
  notDeclined: "The request was not declined",
  declineRequest: "Decline request",
  declineTitle: "Decline this request?",
  askedToSubmit: (partner: string, title: string) => `${partner} asked to submit you for ${title}.`,
  declineEffect: (partner: string) => `Nothing is shared with the employer. ${partner} sees that you declined.`,
  declined: "Request declined",
  declining: "Declining",
  decline: "Decline",
  notWithdrawn: "The submission was not withdrawn",
  withdrawSubmission: "Withdraw submission",
  withdrawTitle: "Withdraw this submission?",
  yourSubmission: (title: string) => `Your submission for ${title}.`,
  withdrawEffect: "The employer loses access to your profile and documents immediately. This cannot be undone.",
  withdrawn: "Submission withdrawn",
  withdrawing: "Withdrawing",
  withdraw: "Withdraw",
};

export const submissionAnswerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-answer.lt"),
  ar: () => import("./submission-answer.ar"),
  pl: () => import("./submission-answer.pl"),
  cs: () => import("./submission-answer.cs"),
  de: () => import("./submission-answer.de"),
});

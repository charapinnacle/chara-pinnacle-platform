import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/response-decisions.lt";
import ar from "#translations/network/response-decisions.ar";
import pl from "#translations/network/response-decisions.pl";
import cs from "#translations/network/response-decisions.cs";
import de from "#translations/network/response-decisions.de";

// The controls around a response: the employer's decisions and candidate submissions, the partner's withdrawal, the
// capacity tolerance of a requirement and the eligibility panel when it could not be read.
export const en = {
  verbs: { shortlisted: "Shortlist", selected: "Select", declined: "Decline" },
  verbWithPartner: {
    shortlisted: (partner: string) => `Shortlist ${partner}`,
    selected: (partner: string) => `Select ${partner}`,
    declined: (partner: string) => `Decline ${partner}`,
  },
  titles: {
    shortlisted: (partner: string) => `Shortlist ${partner}?`,
    selected: (partner: string) => `Select ${partner}?`,
    declined: (partner: string) => `Decline the response of ${partner}?`,
  },
  done: { shortlisted: "Response shortlisted", selected: "Partner selected", declined: "Response declined" },
  confirm: {
    shortlisted: (partner: string) =>
      `${partner} is told that you shortlisted it and sees your company's name. You can select or decline it later.`,
    selected: (partner: string) =>
      `${partner} is told that you selected it and can then submit candidates for this requirement. A selection is final.`,
    declined: (partner: string) => `${partner} is told that you declined its response. A decline is final.`,
  },
  notAPartyAgreement: `${BRAND_NAME} is not a party to your agreement or any payment with this partner.`,
  allowSubmissions: "Allow candidate submissions",
  closeSubmissions: "Close candidate submissions",
  allowSubmissionsFrom: (partner: string) => `Allow candidate submissions from ${partner}`,
  closeSubmissionsFor: (partner: string) => `Close candidate submissions for ${partner}`,
  submissionsAllowed: "Candidate submissions allowed",
  submissionsClosed: "Candidate submissions closed",
  submissionsNotChanged: "The candidate submissions were not changed",
  decisionNotSaved: "The decision was not saved",
  noteLabel: "Note to the partner",
  noteDescription: (count: string) => `Optional. The partner will see this note, no one else. ${count}.`,
  cancel: "Cancel",
  withdraw: "Withdraw response",
  withdrawTitle: "Withdraw this response?",
  withdrawText:
    "The employer sees that you withdrew it. This is final: the response still counts against this month's responses and your company cannot respond to this job order again.",
  reasonLabel: "Reason (optional)",
  reasonDescription: (count: string) => `The employer reads the reason. ${count}.`,
  notWithdrawn: "The response was not withdrawn",
  withdrawn: "Response withdrawn",
  toleranceHeading: "Workers partners may offer",
  toleranceText: (maximum: number) =>
    `Partners can offer up to ${formatCount(maximum, "en")} workers now. Allow a few per cent more than you need if a partner may offer extra workers to cover drop-outs.`,
  toleranceLabel: "Per cent above the workers needed",
  toleranceDescription: "A whole number from 0 to 100.",
  saveTolerance: "Save tolerance",
  toleranceNotSaved: "The tolerance was not saved",
  toleranceSaved: "Tolerance saved",
  nothingChanged: "Nothing changed",
  eligibilityNotChecked: "Whether your company can respond could not be checked",
};

export const responseDecisionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-decisions.lt"),
  ar: () => import("./response-decisions.ar"),
  pl: () => import("./response-decisions.pl"),
  cs: () => import("./response-decisions.cs"),
  de: () => import("./response-decisions.de"),
});

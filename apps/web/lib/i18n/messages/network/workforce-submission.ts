import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The field errors of a candidate submission (lib/validation/submission.ts): the partner's request to a candidate and the
// candidate's answer with the documents to share.
export const en = {
  candidateEmailRequired: "Enter the candidate's email address.",
  candidateEmailInvalid: "Enter a valid email address, like name@example.com.",
  candidateEmailTooLong: "The email address must have 254 characters or fewer.",
  noteTooLong: (max: number) => `The note must have ${formatCount(max, "en")} characters or fewer.`,
  shareConsentRequired: "Confirm that you agree to share your profile and the selected documents.",
  documentsAtMost: (max: number) => `Select at most ${max} documents`,
};

export const workforceSubmissionMessages = await defineMessages(en, {
  lt: () => import("./workforce-submission.lt"),
  ar: () => import("./workforce-submission.ar"),
  pl: () => import("./workforce-submission.pl"),
  cs: () => import("./workforce-submission.cs"),
  de: () => import("./workforce-submission.de"),
});

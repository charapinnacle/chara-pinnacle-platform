import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-submission.lt";
import ar from "#translations/network/workforce-submission.ar";
import pl from "#translations/network/workforce-submission.pl";
import cs from "#translations/network/workforce-submission.cs";
import de from "#translations/network/workforce-submission.de";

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

export const workforceSubmissionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-submission.lt"),
  ar: () => import("./workforce-submission.ar"),
  pl: () => import("./workforce-submission.pl"),
  cs: () => import("./workforce-submission.cs"),
  de: () => import("./workforce-submission.de"),
});

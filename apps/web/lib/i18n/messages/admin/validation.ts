import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/validation.lt";
import ar from "#translations/admin/validation.ar";
import pl from "#translations/admin/validation.pl";
import cs from "#translations/admin/validation.cs";
import de from "#translations/admin/validation.de";

// The field errors of the console's own forms (lib/validation/admin.ts): the searches, the statements of reasons, the audit
// filter, the date ranges of the statistics, the legal documents, the staff roles and the MFA reset.
export const en = {
  chooseRole: "Choose a role.",
  searchTooShort: "Enter at least 3 characters.",
  atMost: (count: number) => `Use at most ${count} characters.`,
  atLeast: (count: number) => `Use at least ${count} characters.`,
  enterReason: "Enter the reason.",
  reasonTooShort: "Give a reason of at least 10 characters.",
  reasonTooLong: (count: number) => `The reason can have at most ${count} characters.`,
  invalidUserId: "Enter a valid user id.",
  dateFormat: "Enter a date as year-month-day.",
  startAfterEnd: "The start date must not be after the end date.",
  atMostDays: (days: number) => `Choose at most ${days} days.`,
  choosePeriod: "Choose a period.",
  endAfterToday: "The end date must not be after today.",
  slugFormat: "Use lower-case letters, digits and single hyphens.",
  titleLength: "Enter a title of 3 to 200 characters.",
  enterBody: "Enter the text of the document.",
  bodyTooLong: "The text can have at most 200,000 characters.",
  changeSummaryLength: "Describe the change in 10 to 1000 characters.",
  confirmIdentity: "Confirm that you verified this person's identity.",
};

export const adminValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./validation.lt"),
  ar: () => import("./validation.ar"),
  pl: () => import("./validation.pl"),
  cs: () => import("./validation.cs"),
  de: () => import("./validation.de"),
});

import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-response.lt";
import ar from "#translations/network/workforce-response.ar";
import pl from "#translations/network/workforce-response.pl";
import cs from "#translations/network/workforce-response.cs";
import de from "#translations/network/workforce-response.de";

// The field errors of a partner's response to a job order (lib/validation/response.ts): the proposal, the terms beside it,
// the withdrawal, the documents and the note of a decision. The errors the server refusals share are in
// response-refusals.ts.
export const en = {
  capacityRequired: "Enter the number of workers you can supply.",
  availableFromRequired: "Enter the date from which you can supply workers.",
  availableFromPast: "The date cannot be in the past.",
  validDate: "Choose a valid date.",
  feeModelRequired: "Choose a fee model.",
  currencyRequired: "Select a currency from the list.",
  feeModelForKind: "Choose one of the fee models offered here.",
  amountRequired: "Enter the amount.",
  amountFormat: "Enter an amount above 0 with at most 2 decimals, for example 1500 or 1500.50.",
  amountTooHigh: "The amount cannot be more than 9,999,999.99.",
  percentRange: "Enter a percentage above 0 and at most 100, for example 12.5.",
  levelNeedsLanguage: "Choose the language of this level.",
  levelRange: "Choose a level from A1 to C2.",
  yearsRange: "Enter a number of years from 0 to 50.",
  daysRange: "Enter a number of days from 0 to 365.",
  leadWeeksRange: "Enter a number of weeks from 1 to 104.",
  assignmentWeeksRange: "Enter a number of weeks from 1 to 260.",
  termRequired: {
    guaranteeDays: "Enter the guarantee period in days, 0 if there is none.",
    assignmentWeeks: "Enter how many weeks the assignment lasts.",
  },
  tooLong: {
    timeline: (max: number) => `The timeline must have ${formatCount(max, "en")} characters or fewer.`,
    certificates: (max: number) => `The certificates and tests must have ${formatCount(max, "en")} characters or fewer.`,
    notes: (max: number) => `The notes must have ${formatCount(max, "en")} characters or fewer.`,
    reason: (max: number) => `The reason must have ${formatCount(max, "en")} characters or fewer.`,
    note: (max: number) => `The note must have ${formatCount(max, "en")} characters or fewer.`,
  },
  documentTooLarge: "Choose a PDF file of up to 15 MB.",
  documentNotPdf: "Choose a PDF file.",
  documentName: "Rename the file to between 5 and 120 characters ending in .pdf, without slashes.",
};

export const workforceResponseMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-response.lt"),
  ar: () => import("./workforce-response.ar"),
  pl: () => import("./workforce-response.pl"),
  cs: () => import("./workforce-response.cs"),
  de: () => import("./workforce-response.de"),
});

import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/connections-validation.lt";
import ar from "#translations/network/connections-validation.ar";
import pl from "#translations/network/connections-validation.pl";
import cs from "#translations/network/connections-validation.cs";
import de from "#translations/network/connections-validation.de";

// The field errors of Send inquiry, Request workforce and Invite to job, which the dialogs and the server actions give.
export const en = {
  inquiryTooShort: (min: number) => `Write at least ${formatCount(min, "en")} characters, so the partner knows what you need.`,
  inquiryTooLong: (max: number) => `An inquiry has at most ${formatCount(max, "en")} characters.`,
  messageTooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
  noControlCharacters: "Remove the special characters.",
  selectOccupation: "Select an occupation from the list.",
  quantityRange: (max: number) => `Enter a number of workers from 1 to ${formatCount(max, "en")}.`,
  selectCountry: "Select a country from the list.",
  enterCity: "Enter the city or region.",
  cityTooLong: (max: number) => `A city or region has at most ${formatCount(max, "en")} characters.`,
  enterStartDate: "Enter the start date.",
  invalidDate: "Choose a valid date.",
  startDateInPast: "The start date cannot be in the past.",
  selectVacancy: "Select a vacancy.",
};

export const connectionValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./connections-validation.lt"),
  ar: () => import("./connections-validation.ar"),
  pl: () => import("./connections-validation.pl"),
  cs: () => import("./connections-validation.cs"),
  de: () => import("./connections-validation.de"),
});

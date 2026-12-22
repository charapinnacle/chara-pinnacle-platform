import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-search-errors.lt";
import ar from "#translations/public/jobs-search-errors.ar";
import pl from "#translations/public/jobs-search-errors.pl";
import cs from "#translations/public/jobs-search-errors.cs";
import de from "#translations/public/jobs-search-errors.de";

// Why a value of the vacancy search, typed in its form or found in its address, is refused. The amounts keep the point as
// the decimal separator: the field accepts no other.
export const en = {
  keywordTooLong: "Use 100 characters or fewer in the keyword.",
  selectCountry: "Select a country from the list.",
  cityTooLong: "Use 100 characters or fewer in the city.",
  employerLength: "Use 2 to 100 characters in the employer.",
  experienceFormat: (max: number) => `Enter your experience as a whole number of years from 0 to ${max}.`,
  selectOccupation: "Select an occupation from the list.",
  selectIndustry: "Select an industry from the list.",
  selectEmploymentType: "Select an employment type from the list.",
  salaryFormat: "Enter an amount above 0 and up to 9,999,999.99, for example 2800 or 2800.50.",
  selectCurrency: "Select a currency from the list.",
  selectPayPeriod: "Select a pay period from the list.",
  selectRecruitment: "Select local or international recruitment.",
  currencyForSalary: "Select a currency for the minimum salary.",
  periodForSalary: "Select a pay period for the minimum salary.",
  invalidCursor: "The page link is not valid, so the first page is shown.",
};

export const jobSearchErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-search-errors.lt"),
  ar: () => import("./jobs-search-errors.ar"),
  pl: () => import("./jobs-search-errors.pl"),
  cs: () => import("./jobs-search-errors.cs"),
  de: () => import("./jobs-search-errors.de"),
});

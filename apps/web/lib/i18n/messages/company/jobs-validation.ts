import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-validation.lt";
import ar from "#translations/company/jobs-validation.ar";
import pl from "#translations/company/jobs-validation.pl";
import cs from "#translations/company/jobs-validation.cs";
import de from "#translations/company/jobs-validation.de";

// The refusals of the vacancy form (FR-C1), shared by the browser and the server action. An amount's errors name the field
// by its label in the language: inside the sentence in English, as a label before the rule in the others.
export const en = {
  titleRequired: "Enter the title.",
  titleTooShort: "The title must have at least 5 characters.",
  titleTooLong: "The title must have 120 characters or fewer.",
  noControlCharacters: "Remove the special characters.",
  descriptionRequired: "Enter the description.",
  descriptionTooShort: "The description must have at least 50 characters.",
  descriptionTooLong: "The description must have 10,000 characters or fewer.",
  selectOccupation: "Select an occupation from the list.",
  selectIndustry: "Select an industry from the list.",
  selectCountry: "Select a country from the list.",
  cityRequired: "Enter the city.",
  cityTooLong: "The city must have 100 characters or fewer.",
  selectEmploymentType: "Select an employment type.",
  selectCurrency: "Select a currency from the list.",
  selectPayPeriod: "Select a pay period.",
  selectRecruitmentPreference: "Select a recruitment preference.",
  requiredExperienceFormat: (max: number) => `Enter a whole number of years from 0 to ${max}, or leave it empty.`,
  amountFormat: "Enter an amount of 0 or more, for example 2800 or 2800.50.",
  amountDecimals: (label: string) => `The ${label} can have at most 2 decimals.`,
  amountTooLarge: (label: string) => `The ${label} cannot be more than 9,999,999.99.`,
  minimumSalary: "minimum salary",
  maximumSalary: "maximum salary",
  salaryOrder: "The minimum salary cannot be higher than the maximum.",
  currencyWithSalary: "Select a currency when you enter a salary.",
  payPeriodWithSalary: "Select a pay period when you enter a salary.",
};

export const jobValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-validation.lt"),
  ar: () => import("./jobs-validation.ar"),
  pl: () => import("./jobs-validation.pl"),
  cs: () => import("./jobs-validation.cs"),
  de: () => import("./jobs-validation.de"),
});

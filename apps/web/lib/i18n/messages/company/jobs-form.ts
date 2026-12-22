import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-form.lt";
import ar from "#translations/company/jobs-form.ar";
import pl from "#translations/company/jobs-form.pl";
import cs from "#translations/company/jobs-form.cs";
import de from "#translations/company/jobs-form.de";

// The vacancy form: its fields, hints and buttons, and what it says after saving. The occupations stay English for now, so
// the example of a search is the English name.
export const en = {
  followRules: "Vacancies must follow the <link>Platform Rules</link>.",
  title: "Title",
  description: "Description",
  descriptionHint: "50 to 10,000 characters. Plain text; line breaks are kept.",
  occupation: "Occupation",
  occupationHint: "Search the ISCO-08 list by name, for example welder. Only occupations from the list can be saved.",
  occupationPlaceholder: "Search for an occupation",
  noOccupation: "No matching occupation",
  industry: "Industry",
  industryPlaceholder: "Choose an industry",
  country: "Country",
  countryPlaceholder: "Choose a country",
  city: "City",
  cityHint: "Choose the country first: City then suggests its cities, and takes any city you type.",
  cityPlaceholder: "Type a city",
  noSuggestion: "No suggestion",
  employmentType: "Employment type",
  employmentTypePlaceholder: "Choose an employment type",
  requiredExperience: "Required experience (years)",
  requiredExperienceHint: "Optional. A whole number from 0 to 40; leave it empty when the vacancy asks for none.",
  salary: "Salary (optional)",
  salaryMin: "Salary minimum",
  salaryMax: "Salary maximum",
  currency: "Currency",
  currencyPlaceholder: "Choose a currency",
  payPeriod: "Pay period",
  payPeriodPlaceholder: "Choose a pay period",
  accommodation: "Accommodation provided",
  visaSupport: "Visa support offered",
  recruitmentPreference: "Recruitment preference",
  recruitmentPreferencePlaceholder: "Choose a recruitment preference",
  saving: "Saving vacancy...",
  saveChanges: "Save changes",
  saveVacancy: "Save vacancy",
  couldNotSave: "Could not save the vacancy",
  noChanges: "No changes to save",
  saved: "Vacancy saved",
};

export const jobFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-form.lt"),
  ar: () => import("./jobs-form.ar"),
  pl: () => import("./jobs-form.pl"),
  cs: () => import("./jobs-form.cs"),
  de: () => import("./jobs-form.de"),
});

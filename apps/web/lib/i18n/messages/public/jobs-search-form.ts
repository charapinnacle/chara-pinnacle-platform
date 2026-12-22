import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-search-form.lt";
import ar from "#translations/public/jobs-search-form.ar";
import pl from "#translations/public/jobs-search-form.pl";
import cs from "#translations/public/jobs-search-form.cs";
import de from "#translations/public/jobs-search-form.de";

// The fields of the vacancy search form on Find jobs.
export const en = {
  searchJobs: "Search jobs",
  keyword: "Keyword",
  keywordPlaceholder: "Job title or skill",
  country: "Country",
  anyCountry: "Any country",
  city: "City",
  anyCity: "Any city",
  noSuggestion: "No suggestion",
  searching: "Searching...",
  filters: "Filters",
  active: "active",
  occupation: "Occupation",
  anyOccupation: "Any occupation",
  noMatchingOccupation: "No matching occupation",
  industry: "Industry",
  anyIndustry: "Any industry",
  employmentType: "Employment type",
  anyEmploymentType: "Any employment type",
  recruitment: "Recruitment",
  localAndInternational: "Local and international",
  employer: "Employer",
  employerHint: "Part of the name of the company, at least 2 characters.",
  experience: "My experience (years)",
  experienceHint: "Shows the vacancies that ask for this many years or fewer, and those that ask for none.",
  minimumSalary: "Minimum salary",
  salaryAtLeast: "Salary at least",
  currency: "Currency",
  chooseCurrency: "Choose a currency",
  payPeriod: "Pay period",
  choosePayPeriod: "Choose a pay period",
  accommodation: "Accommodation provided",
  visaSupport: "Visa support offered",
  showResults: "Show results",
};

export const jobSearchFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-search-form.lt"),
  ar: () => import("./jobs-search-form.ar"),
  pl: () => import("./jobs-search-form.pl"),
  cs: () => import("./jobs-search-form.cs"),
  de: () => import("./jobs-search-form.de"),
});

import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-search.lt";
import ar from "#translations/network/find-workers-search.ar";
import pl from "#translations/network/find-workers-search.pl";
import cs from "#translations/network/find-workers-search.cs";
import de from "#translations/network/find-workers-search.de";

// The filters of Find Workers, in the form and in the address: their labels and the errors of a value that does not parse.
export const en = {
  filterWorkers: "Filter workers",
  searchWorkers: "Search workers",
  searchPlaceholder: "Welders, truck drivers, electricians, cooks",
  occupation: "Occupation",
  anyOccupation: "Any occupation",
  noOccupation: "No matching occupation",
  livesIn: "Lives in",
  anyCountry: "Any country",
  noCountry: "No matching country",
  destination: "Destination country",
  anyDestination: "Any destination",
  availability: "Availability",
  anyTime: "Any time",
  availableNow: "Available now",
  availableByDate: "Available by a date",
  availableBy: "Available by",
  moreFilters: "More filters",
  skills: "Skills",
  skillsHint: "Separate skills with commas.",
  language: "Language",
  anyLanguage: "Any language",
  languageLevel: "Language level, at least",
  anyLevel: "Any level",
  minExperience: "Years of experience, at least",
  industry: "Preferred industry",
  anyIndustry: "Any industry",
  employmentType: "Employment type",
  anyType: "Any type",
  mayWorkIn: "May work in",
  lockedFilters: (labels: string) => `${labels}: available on Professional and Enterprise.`,
  seePlans: "See plans",
  searching: "Searching...",
  showWorkers: "Show workers",
  errors: {
    tooLong: "Enter at most 100 characters.",
    occupation: "Select an occupation from the list.",
    country: "Select a country from the list.",
    destination: "Select a destination country from the list.",
    availability: "Select an availability from the list.",
    date: "Enter a date.",
    skills: (max: number) => `Enter up to ${max} skills separated by commas, each up to 50 characters.`,
    language: "Select a language from the list.",
    level: "Select a level from the list.",
    experience: "Enter a number of years from 0 to 60.",
    industry: "Select an industry from the list.",
    employmentType: "Select an employment type from the list.",
    availableBy: "Enter the date by which workers must be available.",
    cursor: "The page link is not valid, so the first page is shown.",
  },
};

export const findWorkersSearchMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-search.lt"),
  ar: () => import("./find-workers-search.ar"),
  pl: () => import("./find-workers-search.pl"),
  cs: () => import("./find-workers-search.cs"),
  de: () => import("./find-workers-search.de"),
});

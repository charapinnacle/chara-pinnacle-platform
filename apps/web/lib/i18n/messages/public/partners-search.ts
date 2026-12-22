import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-search.lt";
import ar from "#translations/public/partners-search.ar";
import pl from "#translations/public/partners-search.pl";
import cs from "#translations/public/partners-search.cs";
import de from "#translations/public/partners-search.de";

// The search form of the two partner directories and the refusals of its fields, which the address of a search gives too.
export const en = {
  errors: {
    destination: "Select a destination country from the list.",
    occupation: "Select an occupation from the list.",
    basedIn: "Select the country where the company is based from the list.",
    industry: "Select an industry from the list.",
    language: "Select a language from the list.",
    recruitment: "Select local or international recruitment.",
    workforceSize: "Select a workforce size from the list.",
    capacity: "Enter a number of workers from 1 to 100,000.",
    withinDays: "Enter a number of days from 1 to 365.",
    sources: "Select up to 20 source countries from the list.",
    staffingType: "Select staffing types from the list.",
    cursor: "The page link is not valid, so the first page is shown.",
  },
  form: {
    searchRecruitment: "Search recruitment partners",
    searchStaffing: "Search staffing partners",
    destination: "Destination country",
    anyDestination: "Any destination",
    noMatchingCountry: "No matching country",
    occupation: "Occupation",
    anyOccupation: "Any occupation",
    noMatchingOccupation: "No matching occupation",
    searching: "Searching...",
    search: "Search partners",
    filters: "Filters",
    basedIn: "Based in",
    anyCountry: "Any country",
    industry: "Industry",
    anyIndustry: "Any industry",
    workforceSize: "Workforce size",
    anySize: "Any size",
    language: "Language",
    anyLanguage: "Any language",
    noMatchingLanguage: "No matching language",
    recruitmentType: "Recruitment type",
    localAndInternational: "Local and international",
    staffingType: "Staffing type",
    moreFilters: "More filters",
    sourcesFrom: "Sources workers from",
    sourcesDescription: "Several countries at once need a plan with advanced partner search.",
    typeACountry: "Type a country",
    anyCountryChosen: "Any country.",
    workforceCapacity: "Workforce capacity",
    capacityHint: "Needs signing in and a plan with advanced partner search. Only listings confirmed recently count.",
    workersAtLeast: "Workers available, at least",
    availableWithin: "Available within (days)",
    showResults: "Show results",
  },
};

export const partnersSearchMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-search.lt"),
  ar: () => import("./partners-search.ar"),
  pl: () => import("./partners-search.pl"),
  cs: () => import("./partners-search.cs"),
  de: () => import("./partners-search.de"),
});

import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-form.lt";
import ar from "#translations/network/requirement-form.ar";
import pl from "#translations/network/requirement-form.pl";
import cs from "#translations/network/requirement-form.cs";
import de from "#translations/network/requirement-form.de";

// The form of a workforce requirement (FR-M1): its fields, hints, lists of destinations and occupations, and what it says
// after saving. Outside English an occupation or a country follows a colon, because their nouns change with the case.
export const en = {
  failure: "Could not save the workforce requirement",
  savedEdit: "Workforce requirement saved",
  savedDraft: "Draft saved",
  removed: (name: string) => `Removed ${name}`,
  occupationFallback: (number: number) => `occupation ${number}`,
  destinationFallback: (number: number) => `destination country ${number}`,
  intro:
    "A workforce requirement describes one need for a group of workers; candidates do not apply to it. It must follow the <link>Platform Rules</link> and may not ask for gender, age, nationality, religion, marital status or other personal characteristics.",
  legends: {
    workersAndPlace: "Workers and place",
    furtherDestinations: "Further destination countries",
    occupations: "Occupations",
    work: "Work",
    salary: "Salary or budget (optional)",
    support: "Support",
    recruitment: "Recruitment",
  },
  titleOptional: "Title (optional)",
  titleHint: "Leave it empty and we write one from the workers, the occupations and the place.",
  numberOfWorkers: "Number of workers",
  country: "Country",
  countryPlaceholder: "Choose a country",
  cityRegion: "City or region",
  cityPlaceholder: "Type a city or region",
  noSuggestion: "No suggestion",
  industry: "Industry",
  industryPlaceholder: "Choose an industry",
  mainDestination: "The country above is the main destination.",
  mainDestinationMore: (max: number) =>
    `The country above is the main destination. If the workers are needed in several countries, add up to ${max} more.`,
  destinationLabel: (number: number) => `Destination country ${number}`,
  remove: "Remove",
  addDestination: "Add destination country",
  removeToPublish: "Remove the further destinations to publish this requirement on your plan.",
  removeToReopen: "Remove the further destinations to reopen this requirement on your plan.",
  upgrade: "Upgrade",
  occupationsHint: (max: number) => `One to ${max} occupations from the ISCO-08 list. The quantities add up to the number of workers.`,
  occupationLabel: (number: number) => `Occupation ${number}`,
  occupationPlaceholder: "Search for an occupation",
  noOccupation: "No matching occupation",
  quantityOf: (name: string) => `Quantity of ${name}`,
  total: (total: number) => `Total: ${formatCount(total, "en")} workers`,
  totalOf: (total: number, workers: number) => `Total: ${formatCount(total, "en")} of ${formatCount(workers, "en")} workers`,
  addOccupation: "Add occupation",
  skillsOptional: "Skills (optional)",
  skillsHint: "Up to 1,000 characters, for example MIG/MAG welding, blueprint reading.",
  prohibitedNotice: "Describe the work and the skills it needs. See the <link>Platform Rules</link>.",
  experienceOptional: "Experience in years (optional)",
  startDate: "Start date",
  durationOptional: "Project duration in months (optional)",
  durationHint: "Leave it empty for permanent or open-ended work.",
  employmentType: "Employment type",
  employmentTypePlaceholder: "Choose an employment type",
  salaryMin: "Salary minimum",
  salaryMax: "Salary maximum",
  currency: "Currency",
  currencyPlaceholder: "Choose a currency",
  payPeriod: "Pay period",
  payPeriodPlaceholder: "Choose a pay period",
  accommodation: "Accommodation provided",
  workPermit: "Work permit support offered",
  visa: "Visa support offered",
  recruitmentPreference: "Recruitment preference",
  recruitmentPreferencePlaceholder: "Choose a recruitment preference",
  partnerNeed: "Need workforce partners?",
  partnerNeedPlaceholder: "Choose an answer",
  saving: "Saving...",
  saveChanges: "Save changes",
  saveDraft: "Save draft",
  keptInTab: "What you enter is kept in this browser tab until you save it.",
  clearForm: "Clear the form",
};

export const requirementFormTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-form.lt"),
  ar: () => import("./requirement-form.ar"),
  pl: () => import("./requirement-form.pl"),
  cs: () => import("./requirement-form.cs"),
  de: () => import("./requirement-form.de"),
});

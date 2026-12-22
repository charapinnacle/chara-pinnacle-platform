import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-offer.lt";
import ar from "#translations/network/workforce-offer.ar";
import pl from "#translations/network/workforce-offer.pl";
import cs from "#translations/network/workforce-offer.cs";
import de from "#translations/network/workforce-offer.de";

// What you offer (FR-K2): the form of the onboarding step and the workforce profile, its field errors and the refusals of
// its server action.
export const en = {
  failureTitle: "Could not save what you offer",
  saved: "Workforce offer saved",
  recruitmentTypeDescriptions: {
    local: "Workers who already live in the country of the job.",
    international: "Workers who move to the country of the job.",
    both: "Workers who live in the country of the job and workers who move there.",
  },
  occupationsRecruit: "Which occupations do you recruit for?",
  occupationsSupply: "Which occupations do you supply?",
  occupationsDescription: "Search by job name, for example welder. Only occupations from the list can be saved.",
  occupationPlaceholder: "Type an occupation",
  noMatchingOccupation: "No matching occupation",
  noOccupations: "No occupations chosen yet.",
  industriesLabel: "Which industries do you serve? (optional)",
  industryPlaceholder: "Type an industry",
  noMatchingIndustry: "No matching industry",
  noIndustries: "No industries chosen yet.",
  languagesCandidates: "Which languages do your candidates speak? (optional)",
  languagesWorkers: "Which languages do your workers speak? (optional)",
  languagePlaceholder: "Type a language",
  noMatchingLanguage: "No matching language",
  noLanguages: "No languages chosen yet.",
  recruitmentType: "Recruitment type",
  supplyType: "Supply type",
  staffingService: "We also supply staff (staffing)",
  staffingTypesLegend: "Staffing types (choose at least one)",
  companySize: "Company size (optional)",
  chooseSize: "Choose a size",
  yearFounded: "Year founded (optional)",
  steps: {
    occupations: "Occupations",
    industriesAndLanguages: "Industries and languages",
    howYouRecruit: "How you recruit",
    yourCompany: "Your company",
  },
  saving: "Saving...",
  continue: "Continue",
  save: "Save what you offer",
  errors: {
    fromList: "Choose from the list.",
    staffingTypeRequired: "Choose at least one staffing type.",
    enterYear: "Enter a year, for example 2015.",
    yearBetween: (max: number) => `Enter a year between 1800 and ${max}.`,
    occupationRequired: "Choose at least one occupation.",
    recruitmentTypeRequired: "Choose a recruitment type.",
    staffingServiceRequired: "Tick that you also supply staff to choose staffing types.",
    releaseOff: "Registration for recruitment and staffing companies is not open at the moment.",
    suspended: "This organisation is suspended, so its workforce offer cannot be changed.",
  },
};

export const workforceOfferMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-offer.lt"),
  ar: () => import("./workforce-offer.ar"),
  pl: () => import("./workforce-offer.pl"),
  cs: () => import("./workforce-offer.cs"),
  de: () => import("./workforce-offer.de"),
});

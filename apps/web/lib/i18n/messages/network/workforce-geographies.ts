import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-geographies.lt";
import ar from "#translations/network/workforce-geographies.ar";
import pl from "#translations/network/workforce-geographies.pl";
import cs from "#translations/network/workforce-geographies.cs";
import de from "#translations/network/workforce-geographies.de";

// Where you serve (FR-K1): the questions, worded after the partner type (AC9), the form of the onboarding step and the
// workforce profile, its field errors, the licence prompt after a save (AC8) and the refusals of its server action. The
// country names stand alone in Lithuanian, Polish and Czech, whose nouns change with the case.
export const en = {
  servedQuestion: {
    recruitment_company: "Where do you recruit for?",
    staffing_company: "Where do you supply workers for?",
  },
  servedDescription: {
    recruitment_company: "The countries where you place workers with employers.",
    staffing_company: "The countries where you supply workers to employers.",
  },
  servedRequired: {
    recruitment_company: "Choose at least one country you recruit for.",
    staffing_company: "Choose at least one country you supply workers for.",
  },
  sourcesRequired: "Choose at least one country you source workers from.",
  countriesFromList: "Choose countries from the list.",
  failureTitle: "Could not save your countries",
  countryPlaceholder: "Type a country",
  noMatchingCountry: "No matching country",
  noCountries: "No countries chosen yet.",
  saved: "Countries saved",
  basedIn: "Where are you based?",
  fromCompanyDetails: "From your company details.",
  sourcesQuestion: "Where do you source workers from?",
  sourcesDescription: "The countries your workers come from.",
  countriesStep: "Countries",
  overPlan: (used: number, limit: number, plan: string) =>
    `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "country served", other: "countries served" })} on your ${plan} plan.`,
  overUnnamedPlan: (used: number, limit: number) =>
    `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "country served", other: "countries served" })} on your plan.`,
  notEnforced:
    "Plan limits are not enforced yet, so you can save these countries. Once they are, you cannot add a country until you are within your plan. <link>Compare plans</link>",
  saving: "Saving...",
  continue: "Continue",
  save: "Save countries",
  licencePrompt: (country: string) => `${country} requires a licence for responses to job orders. Add your licence now?`,
  addLicence: (country: string) => `Add licence<sr> for ${country}</sr>`,
  later: (country: string) => `Later<sr>, the licence for ${country}</sr>`,
  releaseOff: "Registration for recruitment and staffing companies is not open at the moment.",
  suspended: "This organisation is suspended, so its countries cannot be changed.",
};

export const workforceGeographiesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-geographies.lt"),
  ar: () => import("./workforce-geographies.ar"),
  pl: () => import("./workforce-geographies.pl"),
  cs: () => import("./workforce-geographies.cs"),
  de: () => import("./workforce-geographies.de"),
});

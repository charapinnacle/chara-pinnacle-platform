import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-availability.lt";
import ar from "#translations/network/workforce-availability.ar";
import pl from "#translations/network/workforce-availability.pl";
import cs from "#translations/network/workforce-availability.cs";
import de from "#translations/network/workforce-availability.de";

// The availability listings of the workforce profile: the list, the listing form and its field errors. A recruitment
// company lists candidates, a staffing company workers on its payroll; a date parameter is already formatted.
export const en = {
  saveFailed: "Could not save the listing",
  addListing: "Add a listing",
  listingsOfLimit: (count: number, limit: number) =>
    `${formatCount(count, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "listing", other: "listings" })}.`,
  emptyTitle: "No availability listed yet",
  emptyMember: "Your owner or an administrator lists the workers your company can supply.",
  emptyNoProfile:
    "A listing names one of the occupations you offer and one of the countries you source workers from. Add them above first.",
  listLabel: "Availability listings",
  heading: (occupation: string, country: string) => `${occupation}, ${country}`,
  listingName: (occupation: string, country: string) => `${occupation} from ${country}`,
  edit: "Edit",
  delete: "Delete",
  theListingFor: (name: string) => ` the listing for ${name}`,
  editTitle: "Edit the listing",
  deleteTitle: (name: string) => `Delete the listing for ${name}?`,
  listingSaved: "Listing saved",
  occupation: "Occupation",
  chooseOccupation: "Choose an occupation",
  noMatchingOccupation: "No matching occupation",
  sourceCountry: "Source country",
  chooseCountry: "Choose a country",
  noMatchingCountry: "No matching country",
  forExample: (value: string) => `For example, ${value}`,
  availableFrom: "Available from",
  availableFromHint: "An earlier date is saved as today.",
  skillsLegend: "The workers' skills",
  optional: "(optional)",
  language: "Language",
  chooseLanguage: "Choose a language",
  noMatchingLanguage: "No matching language",
  levelAtLeast: "Level, at least",
  chooseLevel: "Choose a level",
  experienceAtLeast: "Experience, at least (years)",
  certificates: "Certificates and tests",
  certificatesHint: (max: number) =>
    `For example "ISO 9606-1 welders, 3G and 6G, trade-tested". Up to ${formatCount(max, "en")} characters.`,
  cancel: "Cancel",
  saving: "Saving...",
  saveListing: "Save listing",
  deleteFailed: "Could not delete the listing",
  deleteBody: "The listing is removed. This cannot be undone.",
  listingDeleted: "Listing deleted",
  deleteListing: "Delete listing",
  partnerTypes: {
    recruitment_company: {
      available: "Candidates ready to present",
      monthly: "Candidates recruited per month",
      intro: "How many screened candidates you can put forward now and recruit each month, for one occupation and source country.",
      line: (available: number, monthly: number, date: string) =>
        `${formatCount(available, "en")} candidates ready, ${formatCount(monthly, "en")} per month, from ${date}`,
      empty: "List how many candidates you can put forward now and recruit each month, per occupation and source country.",
    },
    staffing_company: {
      available: "Workers available now",
      monthly: "More workers per month",
      intro: "How many workers on your payroll you can supply now and each month, for one occupation and source country.",
      line: (available: number, monthly: number, date: string) =>
        `${formatCount(available, "en")} available, ${formatCount(monthly, "en")} per month, from ${date}`,
      empty: "List how many workers you can supply now and each month, per occupation and source country.",
    },
  },
  errors: {
    chooseOccupation: "Choose an occupation.",
    occupationNotOffered: "Choose one of the occupations you offer.",
    chooseSourceCountry: "Choose a source country.",
    countryNotSourced: "Choose one of the countries you source workers from.",
    enterAvailable: "Enter how many workers are available now.",
    enterMonthly: "Enter how many workers you can supply each month.",
    enterAvailableFrom: "Enter the date from which the workers are available.",
    wholeNumber: (min: number, max: number) => `Enter a whole number from ${formatCount(min, "en")} to ${formatCount(max, "en")}.`,
    validDate: "Choose a valid date.",
    dateWithinDays: (days: number) => `Choose a date up to ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} ahead.`,
  },
};

export const workforceAvailabilityMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-availability.lt"),
  ar: () => import("./workforce-availability.ar"),
  pl: () => import("./workforce-availability.pl"),
  cs: () => import("./workforce-availability.cs"),
  de: () => import("./workforce-availability.de"),
});

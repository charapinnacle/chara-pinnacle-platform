import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-terms.lt";
import ar from "#translations/network/workforce-terms.ar";
import pl from "#translations/network/workforce-terms.pl";
import cs from "#translations/network/workforce-terms.cs";
import de from "#translations/network/workforce-terms.de";

// The standard terms and the stated track record of the workforce profile: their two forms and the refusals of their
// server actions.
export const en = {
  termsFailure: "Could not save the standard terms",
  termsSaved: "Standard terms saved",
  usualFee: "Usual fee",
  percentage: "Percentage",
  amount: "Amount",
  percentPlaceholder: "For example, 12.5",
  amountPlaceholder: "For example, 1500",
  currency: "Currency",
  chooseCurrency: "Choose a currency",
  noMatchingCurrency: "No matching currency",
  guarantee: "Guarantee period (days, optional)",
  guaranteeDescription: "A free replacement if a hire leaves within it; 0 for none.",
  guaranteePlaceholder: "For example, 90",
  assignment: "Shortest assignment (weeks, optional)",
  assignmentDescription: "The shortest time you lease workers for.",
  assignmentPlaceholder: "For example, 12",
  note: "What the fee includes (optional)",
  noteDescription: (max: number) => `For example "Trade test and visa processing included". Up to ${formatCount(max, "en")} characters.`,
  saving: "Saving...",
  saveTerms: "Save standard terms",
  recordFailure: "Could not save the track record",
  recordSaved: "Track record saved",
  placements: "Workers placed in the last 12 months (optional)",
  placementsPlaceholder: "For example, 120",
  countriesPlaced: "Countries you have placed workers in (optional)",
  countryPlaceholder: "Type a country",
  noMatchingCountry: "No matching country",
  noCountries: "No countries chosen yet.",
  saveRecord: "Save track record",
  errors: {
    feeModelForKind: "Choose one of the fee models offered here.",
    currencyFromList: "Select a currency from the list.",
    checkAmount: "Check the amount for this fee model.",
    countriesFromList: "Choose countries from the list.",
    wholeNumber: "Enter a whole number of 0 or more.",
    releaseOff: "The workforce profile cannot be changed at the moment.",
    suspended: "This organisation is suspended, so its profile cannot be changed.",
  },
};

export const workforceTermsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-terms.lt"),
  ar: () => import("./workforce-terms.ar"),
  pl: () => import("./workforce-terms.pl"),
  cs: () => import("./workforce-terms.cs"),
  de: () => import("./workforce-terms.de"),
});

import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-validation.lt";
import ar from "#translations/network/requirement-validation.ar";
import pl from "#translations/network/requirement-validation.pl";
import cs from "#translations/network/requirement-validation.cs";
import de from "#translations/network/requirement-validation.de";

// The errors of the workforce requirement form, which the browser and save_requirement's action both check.
export const en = {
  wholeNumber: (min: number, max: number) => `Enter a whole number from ${formatCount(min, "en")} to ${formatCount(max, "en")}.`,
  titleTooLong: (max: number) => `The title must have ${formatCount(max, "en")} characters or fewer.`,
  cityTooLong: (max: number) => `The city or region must have ${formatCount(max, "en")} characters or fewer.`,
  skillsTooLong: (max: number) => `The skills must have ${formatCount(max, "en")} characters or fewer.`,
  selectOccupation: "Select an occupation from the list.",
  enterQuantity: "Enter how many workers of this occupation you need.",
  selectCountry: "Select a country from the list.",
  enterWorkers: "Enter the number of workers.",
  enterCity: "Enter the city or region.",
  selectIndustry: "Select an industry from the list.",
  destinationsMax: (max: number) => `Add at most ${max} further destination countries.`,
  occupationsMin: "Add at least one occupation.",
  occupationsMax: (max: number) => `Add at most ${max} occupations.`,
  enterStartDate: "Enter the start date.",
  validDate: "Choose a valid date.",
  startInPast: "The start date cannot be in the past.",
  startTooLate: "Choose a start date within the next 3 years.",
  selectEmploymentType: "Select an employment type.",
  selectCurrency: "Select a currency from the list.",
  selectPayPeriod: "Select a pay period.",
  selectRecruitmentPreference: "Select a recruitment preference.",
  choosePartnerNeed: "Choose whether you need workforce partners.",
  duplicateDestination: "This country is already a destination.",
  duplicateOccupation: "This occupation is already listed.",
  quantitiesSum: (total: number) => `Quantities must add up to ${formatCount(total, "en")}.`,
  prohibitedCriterion: "Requirements may not ask for gender, age, nationality or other personal characteristics.",
};

export const requirementValidation = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-validation.lt"),
  ar: () => import("./requirement-validation.ar"),
  pl: () => import("./requirement-validation.pl"),
  cs: () => import("./requirement-validation.cs"),
  de: () => import("./requirement-validation.de"),
});

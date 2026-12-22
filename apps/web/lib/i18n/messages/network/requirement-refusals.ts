import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-refusals.lt";
import ar from "#translations/network/requirement-refusals.ar";
import pl from "#translations/network/requirement-refusals.pl";
import cs from "#translations/network/requirement-refusals.cs";
import de from "#translations/network/requirement-refusals.de";

// What the actions of a workforce requirement say when the database refuses: who may act, a stale or final requirement,
// a field save_requirement names, a status change that is not possible, and the copy into vacancies.
export const en = {
  requirement: {
    releaseOff: "Workforce requirements cannot be changed at the moment.",
    suspended: "This organization is suspended, so its workforce requirements cannot be changed.",
    notAllowed: "You are not allowed to create or edit workforce requirements for this company.",
    notFound: "This workforce requirement could not be found.",
    final: "This workforce requirement is closed or filled, so it can no longer be changed.",
    stale: "This requirement was changed by someone else, reload.",
    tooManyChanges: "Too many changes were made today. Try again tomorrow.",
    hidden:
      "This workforce requirement was hidden by moderation, so it cannot be changed. The reasons and how to appeal are shown on the requirement.",
  },
  fields: {
    checkValue: "Check this value.",
    startDateRange: "Choose a start date from today to 3 years ahead.",
    occupationsRange: "Add 1 to 10 different occupations, each with a whole number of workers.",
    quantitiesTotal: "Quantities must add up to the number of workers.",
    destinationsRange: "Add up to 9 further destination countries from the list.",
    salaryOrder: "The minimum salary cannot be higher than the maximum.",
    salaryTerms: "Select a currency and a pay period when you enter a salary.",
    selectCountry: "Select a country from the list.",
    selectIndustry: "Select an industry from the list.",
    selectCurrency: "Select a currency from the list.",
    selectEachOccupation: "Select each occupation from the list.",
    wholeNumberEach: "Enter a whole number of workers for each occupation.",
    selectEachDestination: "Select each destination country from the list.",
  },
  lifecycle: {
    notPossible: "This change is not possible in the current status of the requirement. Reload the page.",
    closesOnPassed: "The closing date has passed. Extend the requirement before you reopen it.",
    extensionLimit: "This requirement cannot be extended any further.",
    startDatePassed: "The start date has passed. Edit the requirement and choose a new start date before you publish it.",
    quantities: "The quantities no longer add up to the number of workers. Edit the requirement before you publish it.",
  },
  vacancies: {
    notOpen: "Vacancies can be created from an open requirement only. Reload the page.",
  },
};

export const requirementRefusalTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-refusals.lt"),
  ar: () => import("./requirement-refusals.ar"),
  pl: () => import("./requirement-refusals.pl"),
  cs: () => import("./requirement-refusals.cs"),
  de: () => import("./requirement-refusals.de"),
});

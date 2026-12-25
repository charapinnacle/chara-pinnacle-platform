import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-actions.lt";
import ar from "#translations/company/jobs-actions.ar";
import pl from "#translations/company/jobs-actions.pl";
import cs from "#translations/company/jobs-actions.cs";
import de from "#translations/company/jobs-actions.de";

// The refusals of the vacancy actions: saving a vacancy and changing its status.
export const en = {
  checkValue: "Check this value.",
  notAllowed: "You are not allowed to create or edit vacancies for this company.",
  notFound: "This vacancy could not be found.",
  filled: "A filled vacancy is final and cannot be changed.",
  tooManyChanges: "Too many changes were made today. Try again tomorrow.",
  salaryTerms: "Select a currency and a pay period when you enter a salary.",
  changedElsewhere: "This vacancy was changed by someone else, reload.",
  changedElsewhereNow: (status: string) => `This vacancy was changed by someone else, reload. It is now ${status}.`,
  limitReached: "Your plan's limit of open vacancies is reached. Pause or close a vacancy to make room.",
  allowanceUsed: "The free vacancies of your plan are all published. Upgrade your plan to publish more.",
  statusNotAllowed: "You are not allowed to change the status of this vacancy.",
};

export const jobRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-actions.lt"),
  ar: () => import("./jobs-actions.ar"),
  pl: () => import("./jobs-actions.pl"),
  cs: () => import("./jobs-actions.cs"),
  de: () => import("./jobs-actions.de"),
});

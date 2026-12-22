import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-actions.lt";
import ar from "#translations/worker/passport-actions.ar";
import pl from "#translations/worker/passport-actions.pl";
import cs from "#translations/worker/passport-actions.cs";
import de from "#translations/worker/passport-actions.de";

// The refusals of the passport actions and of the Find Workers switches, as the database gives them.
export const en = {
  alreadyAdded: "This is already in your passport.",
  checkValues: "Check the values and try again.",
  dateRefused: "Choose today or a later date that is not too far ahead.",
  entryGone: "This entry is no longer in your passport. Reload the page.",
  limits: {
    worker_skills: "You have reached the limit for skills in your passport.",
    worker_languages: "You have reached the limit for languages in your passport.",
    worker_preferred_countries: "You have reached the limit for preferred countries in your passport.",
    worker_training: "You have reached the limit for training entries in your passport.",
    worker_education: "You have reached the limit for education entries in your passport.",
    worker_employment_history: "You have reached the limit for employment history entries in your passport.",
    worker_preferred_industries: "You have reached the limit for preferred industries in your passport.",
  },
  releaseOff: "Find Workers is not available at the moment.",
  wordingChanged: "The consent text has changed. Reload the page and read the current version before you turn this on.",
  notActive: "Your card cannot be shown while your account is suspended or being deleted.",
  showCardFirst: "Show your card in Find Workers first.",
};

export const passportActionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-actions.lt"),
  ar: () => import("./passport-actions.ar"),
  pl: () => import("./passport-actions.pl"),
  cs: () => import("./passport-actions.cs"),
  de: () => import("./passport-actions.de"),
});

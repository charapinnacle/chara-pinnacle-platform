import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-basics.lt";
import ar from "#translations/worker/passport-basics.ar";
import pl from "#translations/worker/passport-basics.pl";
import cs from "#translations/worker/passport-basics.cs";
import de from "#translations/worker/passport-basics.de";

// The worker's details: the form that creates the passport during onboarding and the details section of the passport.
export const en = {
  firstName: "First name",
  lastName: "Last name",
  headline: "Headline",
  headlineHint:
    "One line about your work, for example Welder with 6 years of experience. Do not enter ID numbers, date of birth, religion, health or other sensitive details.",
  currentCountry: "Current country",
  city: "City (optional)",
  cityHint: "Employers see it only on an application you send them.",
  typeCity: "Type a city",
  noSuggestion: "No suggestion",
  save: "Save details",
  failed: "Could not save your details",
  saved: "Your details were saved",
  createFailed: "Could not create your passport",
  created: "Your passport was created",
  creating: "Creating your passport...",
  create: "Create CHARA Passport",
};

export const passportBasicsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-basics.lt"),
  ar: () => import("./passport-basics.ar"),
  pl: () => import("./passport-basics.pl"),
  cs: () => import("./passport-basics.cs"),
  de: () => import("./passport-basics.de"),
});

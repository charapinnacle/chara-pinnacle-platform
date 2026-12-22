import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-sections.lt";
import ar from "#translations/worker/passport-sections.ar";
import pl from "#translations/worker/passport-sections.pl";
import cs from "#translations/worker/passport-sections.cs";
import de from "#translations/worker/passport-sections.de";

// The one-form sections of the passport: occupation, skills, languages, experience and availability, preferred countries,
// work authorisation, preferred industries and preferred employment types.
export const en = {
  occupation: {
    label: "Occupation",
    hint: "Search the ISCO-08 list by name, for example electrician. Only occupations from the list can be saved.",
    placeholder: "Search for an occupation",
    empty: "No matching occupation",
    save: "Save occupation",
    failed: "Could not save your occupation",
    saved: "Your occupation was saved",
  },
  skills: {
    none: "You have not added any skills yet",
    removed: "Skill removed",
    label: "Skills",
    hint: "Pick a suggestion or type your own, one skill at a time.",
    placeholder: "For example Welding",
    add: "Add skill",
    failed: "Could not add the skill",
    added: "Skill added",
  },
  languages: {
    none: "You have not added any languages yet",
    removed: "Language removed",
    label: "Language",
    placeholder: "Choose a language",
    level: "CEFR level",
    levelPlaceholder: "Choose a level",
    add: "Add language",
    failed: "Could not add the language",
    added: "Language added",
  },
  experience: {
    years: "Years of experience",
    availability: "Availability",
    notSet: "Not set",
    availableFrom: "Available from",
    save: "Set availability",
    failed: "Could not save your experience",
    saved: "Your experience and availability were saved",
  },
  countries: {
    none: "You have not added any preferred countries yet",
    removed: "Country removed",
    label: "Preferred countries",
    hint: "Add the countries where you would like to work, one at a time.",
    add: "Add country",
    failed: "Could not add the country",
    added: "Country added",
  },
  authorizations: {
    none: "You have not added any work authorisations yet",
    name: (country: string) => `work authorisation for ${country}`,
    removed: "Work authorisation removed",
    noExpiry: "(no expiry date)",
    until: (date: string) => `(until ${date})`,
    expired: "Expired",
    label: "Country where you may work",
    expiry: "Expiry date",
    expiryHint: "Leave empty if the right to work does not expire.",
    add: "Add work authorisation",
    failed: "Could not add the work authorisation",
    added: "Work authorisation added",
  },
  industries: {
    none: "No preferred industries yet",
    list: "Preferred industries",
    removed: "Industry removed",
    label: "Preferred industry",
    hint: (max: number) => `Add the industries you would like to work in, one at a time, up to ${max}.`,
    placeholder: "Choose an industry",
    add: "Add industry",
    failed: "Could not add the industry",
    added: "Industry added",
  },
  employmentTypes: {
    none: "No preferred employment types yet",
    list: "Preferred employment types",
    removed: "Employment type removed",
    label: "Preferred employment type",
    placeholder: "Choose an employment type",
    add: "Add employment type",
    failed: "Could not add the employment type",
    added: "Employment type added",
  },
};

export const passportSectionsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-sections.lt"),
  ar: () => import("./passport-sections.ar"),
  pl: () => import("./passport-sections.pl"),
  cs: () => import("./passport-sections.cs"),
  de: () => import("./passport-sections.de"),
});

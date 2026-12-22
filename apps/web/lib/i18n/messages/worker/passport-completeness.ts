import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-completeness.lt";
import ar from "#translations/worker/passport-completeness.ar";
import pl from "#translations/worker/passport-completeness.pl";
import cs from "#translations/worker/passport-completeness.cs";
import de from "#translations/worker/passport-completeness.de";

// The completeness of the passport: the meter, the next item, and the label and rule of each item as the candidate reads
// them (the weights are numbers in lib/passport/completeness.ts).
export const en = {
  complete: "complete",
  meter: "Passport completeness",
  next: "Next:",
  profileComplete: "Profile complete",
  nudgeLabel: "Complete your passport",
  nudge: "A complete passport gives employers more to act on.",
  done: "done",
  notDone: "not done",
  howCalculated: "How is this calculated?",
  explanation: "The score is the sum of the points of the items you have completed, out of 100. Nothing else counts.",
  points: (label: string, weight: number) => `${label}: ${weight} points`,
  items: {
    names: { label: "Name and country", rule: "Your first name, last name and country" },
    occupation: { label: "Occupation", rule: "An occupation chosen from the ISCO-08 list" },
    skills: { label: "Skills", rule: "At least 3 skills" },
    cv: { label: "CV", rule: "A CV that has passed the file check" },
    languages: { label: "Languages", rule: "At least 1 language" },
    experience: { label: "Years of experience", rule: "Any number of years, including 0" },
    availability: { label: "Availability", rule: "Any choice, including unavailable" },
    authorization: { label: "Work authorisation", rule: "At least one country whose authorisation is still valid" },
    headline: { label: "Headline", rule: "A headline that is not blank" },
    training: { label: "Training", rule: "At least 1 training entry" },
    employmentHistory: { label: "Employment history", rule: "At least 1 employment history entry" },
  },
};

export const passportCompletenessMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-completeness.lt"),
  ar: () => import("./passport-completeness.ar"),
  pl: () => import("./passport-completeness.pl"),
  cs: () => import("./passport-completeness.cs"),
  de: () => import("./passport-completeness.de"),
});

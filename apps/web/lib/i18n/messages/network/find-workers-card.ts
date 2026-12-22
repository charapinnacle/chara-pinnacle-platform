import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-card.lt";
import ar from "#translations/network/find-workers-card.ar";
import pl from "#translations/network/find-workers-card.pl";
import cs from "#translations/network/find-workers-card.cs";
import de from "#translations/network/find-workers-card.de";

// The pseudonymous Find Workers card: its terms, the worker's experience, availability and periods of work, and what
// companies see and never see of it, which the worker's passport says too.
export const en = {
  experience: "Experience",
  availability: "Availability",
  livesIn: "Lives in",
  languages: "Languages",
  skills: "Skills",
  preferredCountries: "Preferred countries",
  mayWorkIn: "May work in",
  preferredIndustries: "Preferred industries",
  preferredEmploymentTypes: "Preferred employment types",
  training: "Training",
  employmentHistory: "Employment history",
  noneAdded: "None added",
  occupationNotSet: "Occupation not set",
  availableNow: "Available now",
  availableFrom: (date: string) => `Available from ${date}`,
  notAvailable: "Not available at the moment",
  noExperience: "No experience yet",
  yearsOfExperience: (years: number) => plural("en", years, { one: `${years} year of experience`, other: `${years} years of experience` }),
  since: (month: string) => `since ${month}`,
  period: (from: string, to: string) => `${from} to ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role} in ${country}, ${period}`,
  shows: [
    "Your headline, occupation, skills and years of experience",
    "Your languages and availability",
    "The country you live in, your preferred countries and the countries where you may work",
    "Training, employment history and preferred industries, only if you switch them on",
  ],
  neverShows: [
    "Your name or photo",
    "Your email address, phone number or other contact details",
    "Your documents, such as your CV",
    "The names of your past employers",
  ],
};

export const findWorkersCardMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-card.lt"),
  ar: () => import("./find-workers-card.ar"),
  pl: () => import("./find-workers-card.pl"),
  cs: () => import("./find-workers-card.cs"),
  de: () => import("./find-workers-card.de"),
});

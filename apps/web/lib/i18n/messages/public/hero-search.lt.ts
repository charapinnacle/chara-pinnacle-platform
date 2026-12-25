import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./hero-search";

export default {
  searchJobs: "Ieškoti darbo",
  what: "Ko ieškote",
  whatHint: "Pareigos, įgūdis ar profesija",
  country: "Šalis",
  anyCountry: "Bet kuri šalis",
  city: "Miestas",
  anyCity: "Bet kuris miestas",
  noSuggestion: "Pasiūlymų nėra",
  noCountryMatches: "Tokios šalies nėra",
} satisfies Translation<typeof en>;

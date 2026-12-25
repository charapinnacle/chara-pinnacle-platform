import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./hero-search";

export default {
  searchJobs: "Jobs suchen",
  what: "Was",
  whatHint: "Berufsbezeichnung, Fähigkeit oder Beruf",
  country: "Land",
  anyCountry: "Beliebiges Land",
  city: "Stadt",
  anyCity: "Beliebige Stadt",
  noSuggestion: "Kein Vorschlag",
  noCountryMatches: "Kein passendes Land",
} satisfies Translation<typeof en>;

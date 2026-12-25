import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./hero-search";

export default {
  searchJobs: "Hledat práci",
  what: "Co hledáte",
  whatHint: "Pozice, dovednost nebo profese",
  country: "Země",
  anyCountry: "Jakákoli země",
  city: "Město",
  anyCity: "Jakékoli město",
  noSuggestion: "Žádný návrh",
  noCountryMatches: "Žádná země neodpovídá",
} satisfies Translation<typeof en>;

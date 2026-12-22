import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./hero-search";

export default {
  searchJobs: "Szukaj ofert pracy",
  what: "Czego szukasz",
  whatHint: "Stanowisko, umiejętność lub zawód",
  country: "Kraj",
  anyCountry: "Dowolny kraj",
  city: "Miasto",
  anyCity: "Dowolne miasto",
  noSuggestion: "Brak podpowiedzi",
  noCountryMatches: "Brak pasującego kraju",
} satisfies Translation<typeof en>;

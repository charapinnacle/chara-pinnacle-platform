import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-basics";

export default {
  firstName: "Imię",
  lastName: "Nazwisko",
  headline: "Nagłówek",
  headlineHint:
    "Jedno zdanie o twojej pracy, na przykład „Spawacz z 6-letnim doświadczeniem”. Nie podawaj numerów dokumentów tożsamości, daty urodzenia, wyznania, informacji o zdrowiu ani innych danych wrażliwych.",
  currentCountry: "Obecny kraj",
  city: "Miasto (opcjonalnie)",
  cityHint: "Pracodawcy widzą je tylko w aplikacji, którą im wyślesz.",
  typeCity: "Wpisz miasto",
  noSuggestion: "Brak podpowiedzi",
  save: "Zapisz dane",
  failed: "Nie udało się zapisać danych",
  saved: "Dane zostały zapisane",
  createFailed: "Nie udało się utworzyć twojego CHARA Passport",
  created: "Twój CHARA Passport został utworzony",
  creating: "Tworzenie twojego CHARA Passport...",
  create: "Utwórz CHARA Passport",
} satisfies Translation<typeof en>;

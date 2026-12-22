import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-refusals";

export default {
  fields: { first_name: "Imię", last_name: "Nazwisko", current_country: "Obecny kraj", occupation_id: "Zawód" },
  fieldsInSentence: { first_name: "imię", last_name: "nazwisko", current_country: "obecny kraj", occupation_id: "zawód" },
  addField: {
    first_name: "Dodaj imię",
    last_name: "Dodaj nazwisko",
    current_country: "Dodaj obecny kraj",
    occupation_id: "Dodaj zawód",
  },
  completePassport: "Zanim zaaplikujesz, uzupełnij swój CHARA Passport.",
  openPassport: "Otwórz swój CHARA Passport",
  addFields: (fields: string) => `Zanim zaaplikujesz, uzupełnij w CHARA Passport: ${fields}.`,
  rateLimitedLater: "W krótkim czasie wysłano wiele aplikacji. Spróbuj ponownie później.",
  rateLimitedIn: (inMinutes: string) => `W krótkim czasie wysłano wiele aplikacji. Spróbuj ponownie ${inMinutes}.`,
  documentNotFound: "Jeden z wybranych dokumentów nie jest już dostępny. Odśwież stronę i wybierz ponownie.",
  notCandidate: "Aplikować może tylko aktywne konto kandydata.",
  accountInactive: "Twoje konto jest w trakcie zamykania, więc nie możesz aplikować. Anuluj zamknięcie w ustawieniach, aby znów aplikować.",
  goToSettings: "Przejdź do ustawień",
  directHiringBlocked:
    "Bezpośrednie zatrudnienie z twojego kraju w kraju tej oferty jest niedozwolone, więc nie możesz aplikować bezpośrednio. Może ci pomóc licencjonowany partner rekrutacyjny.",
  coverNoteTooLong: "Twój list motywacyjny jest za długi. Skróć go i wyślij ponownie.",
  tooManyDocuments: "Wybrano za dużo dokumentów. Wybierz mniej i wyślij ponownie.",
  fault: (reference: string) => `Aplikowanie jest chwilowo niedostępne. Spróbuj ponownie później. Numer referencyjny: ${reference}.`,
  notFound: "Nie znaleziono tej aplikacji.",
  notWithdrawable: "Tej aplikacji nie można już wycofać. Odśwież stronę, aby zobaczyć jej etap.",
  notSavable: "Tej oferty nie można już zapisać.",
  onlyCandidatesSave: "Tylko kandydaci mogą zapisywać oferty.",
} satisfies Translation<typeof en>;

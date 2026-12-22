import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-labels";

export default {
  types: { cv: "CV", certificate: "Certyfikat" },
  expired: "Wygasł",
  expiresToday: "Wygasa dzisiaj",
  expiresInDays: (days: number) =>
    plural("pl", days, { one: `Wygasa za ${days} dzień`, few: `Wygasa za ${days} dni`, many: `Wygasa za ${days} dni`, other: `Wygasa za ${days} dnia` }),
  ready: "Gotowy",
  rejected: "Plik odrzucony: nieprawidłowy plik PDF, JPG lub PNG albo nie przeszedł skanowania antywirusowego",
  checking: "Sprawdzanie pliku",
  notFinished: "Przesyłanie niezakończone",
  shareUnknown:
    "Nie udało się sprawdzić, czy ten dokument jest udostępniony. Jeśli tak, jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych razem z nim.",
  sharedWith: (count: number) =>
    plural("pl", count, {
      one: `Ten dokument jest udostępniony w ${count} aplikacji. Jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych w tej aplikacji.`,
      other: `Ten dokument jest udostępniony w ${count} aplikacjach. Jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych w tych aplikacjach.`,
    }),
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./apply-form";

export default {
  failureTitle: "Nie udało się wysłać aplikacji",
  coverNote: "List motywacyjny (opcjonalnie)",
  documents: "Dokumenty do udostępnienia",
  noDocuments: "Nie masz jeszcze dokumentów. Możesz mimo to aplikować albo <link>najpierw dodać dokumenty</link>.",
  consent: (employer: string) => `Zgadzam się udostępnić wybrane dokumenty firmie ${employer} na potrzeby tej aplikacji`,
  submitting: "Wysyłanie",
  submit: "Wyślij aplikację",
  crossBorder:
    "Zatrudnienie za granicą może podlegać wymogom prawnym, takim jak zezwolenia na pracę i wizy. Zanim przyjmiesz ofertę, sprawdź, co dotyczy ciebie i kraju pracodawcy.",
  errors: {
    coverNoteTooLong: (max: number) =>
      `List motywacyjny może mieć maksymalnie ${max} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
    tooManyDocuments: (max: number) =>
      `Wybierz maksymalnie ${max} ${plural("pl", max, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
    consentRequired: "Potwierdź, że zgadzasz się udostępnić wybrane dokumenty.",
  },
  hiringRules: {
    region: "Zasady zatrudniania dla twojego kraju",
    headings: {
      licensed_partner_required: "Aplikuj przez licencjonowanego partnera rekrutacyjnego",
      blocked: "Bezpośrednie aplikowanie z twojego kraju nie jest możliwe",
    },
    findLicensedPartners: "Znajdź licencjonowanych partnerów rekrutacyjnych",
  },
  notAccepting: "Ta oferta nie przyjmuje już aplikacji",
  findVacancies: "Znajdź oferty pracy",
} satisfies Translation<typeof en>;

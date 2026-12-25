import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-profile";

export default {
  title: "Profil pracownika",
  refusals: {
    plan: "Pełne profile pracowników są częścią płatnych planów obejmujących wyszukiwarkę pracowników.",
    rate_limited: "Otwarto zbyt wiele profili w krótkim czasie. Odczekaj minutę i spróbuj ponownie.",
    direct_hiring_blocked:
      "Bezpośrednie zatrudnianie z kraju tego pracownika do twojego kraju jest niedozwolone, więc pełny profil nie jest wyświetlany.",
    direct_hiring_partner_required:
      "Zatrudnienie z kraju tego pracownika do twojego kraju wymaga licencjonowanego partnera rekrutacyjnego, więc pełny profil nie jest wyświetlany.",
  },
  cannotOpen: "Nie można otworzyć tego profilu.",
  seePlans: "Zobacz plany",
  availableNow: "Dostępny od zaraz",
  availableFrom: (date: string) => `Dostępny od ${date}`,
  notAvailable: "Niedostępny",
  notice:
    "Ten pracownik zdecydował się pokazać firmom pełny profil. Otwarcie profilu i każde pobranie są widoczne w dzienniku dostępu pracownika. Używaj tych danych wyłącznie do rekrutacji.",
  overview: "Przegląd",
  employmentHistory: "Historia zatrudnienia",
  education: "Wykształcenie",
  training: "Szkolenia i kwalifikacje",
  workAuthorisation: "Prawo do pracy",
  documents: "Dokumenty",
  occupation: "Zawód",
  experience: "Doświadczenie",
  availability: "Dostępność",
  wantsToWorkIn: "Chce pracować w krajach",
  skills: "Umiejętności",
  languages: "Języki",
  years: (years: number) => plural("pl", years, { one: `${years} rok`, few: `${years} lata`, many: `${years} lat`, other: `${years} roku` }),
  until: (date: string) => `do ${date}`,
  noDocuments: "Ten pracownik nie przesłał jeszcze CV ani certyfikatu.",
  cv: "CV",
  certificate: "Certyfikat",
  document: {
    unavailable: "Ten dokument nie jest już dostępny.",
    notScanned: "Ten plik jest jeszcze sprawdzany i nie można go jeszcze otworzyć.",
  },
} satisfies Translation<typeof en>;

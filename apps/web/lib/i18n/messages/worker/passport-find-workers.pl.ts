import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-find-workers";

export default {
  willSee: "Firmy zobaczą",
  neverSee: "Firmy nigdy nie zobaczą",
  preview: "Podgląd twojej karty",
  visibilityFailed: "Twoja karta w wyszukiwarce pracowników nie została zmieniona",
  sectionsFailed: "Sekcje twojej karty nie zostały zmienione",
  fullProfileFailed: "Ustawienie pełnego profilu nie zostało zmienione",
  sections: {
    training: { label: "Szkolenia", description: "Kursy i kwalifikacje wraz z organizatorem i rokiem." },
    employmentHistory: { label: "Historia zatrudnienia", description: "Stanowiska, kraje i miesiące; nigdy nazwa pracodawcy." },
    industries: { label: "Preferowane branże", description: "Razem z preferowanymi rodzajami zatrudnienia." },
  },
  turnedOn: "Twoja karta jest widoczna w wyszukiwarce pracowników",
  staysOn: "Twoja karta pozostaje widoczna w wyszukiwarce pracowników",
  turnOffAnyTime: "Możesz ją wyłączyć w dowolnym momencie.",
  turnedOff: "Twoja karta jest ukryta w wyszukiwarce pracowników",
  turnedOffDescription: "Firmy już cię nie znajdą. Twoje rozmowy pozostają.",
  fullOn: "Firmy mogą teraz otworzyć twój pełny profil",
  fullOnDescription: "Każda firma, która go otworzy, pojawi się w twoim dzienniku dostępu.",
  fullOff: "Twój pełny profil jest znowu ukryty",
  fullOffDescription: "Firmy widzą twoją kartę bez imienia i nazwiska.",
  sectionsSaved: "Sekcje twojej karty zostały zapisane",
  showCard: "Pokazuj moją kartę w wyszukiwarce pracowników",
  notVisible: "Niewidoczna: firmy nie mogą cię znaleźć",
  hiddenByAccount: "Ukryta, dopóki twoje konto jest zawieszone lub usuwane",
  visibleSince: (date: string) => `Widoczna od ${date}`,
  visibleSinceToday: "Widoczna od dziś",
  unavailable: "Obecnie nie można włączyć wyszukiwarki pracowników.",
  confirmBy: (date: string) =>
    `Potwierdź do ${date}, że twoja karta ma pozostać w wyszukiwarce pracowników. Bez odpowiedzi zostanie ukryta tego dnia.`,
  keepVisible: "Zostaw moją kartę widoczną",
  alsoShow: "Pokazuj też na mojej karcie",
  fullLabel: "Udostępnij mój pełny profil firmom",
  fullOnState:
    "Włączone: firmy z płatnym planem mogą otworzyć twoje imię i nazwisko, miasto, doświadczenie i dokumenty. Każde otwarcie jest w twoim dzienniku dostępu.",
  fullOffState: "Wyłączone: firmy widzą twoją kartę bez imienia i nazwiska oraz dokumentów.",
  fullDialogTitle: "Udostępnić twój pełny profil?",
  fullDialogWho:
    "Pracodawcy, agencje rekrutacyjne i agencje pracy tymczasowej z płatnym planem będą mogli otworzyć twój pełny profil z twojej karty: imię i nazwisko, miasto, nagłówek, zawód, doświadczenie, umiejętności, języki, historię zatrudnienia z nazwami pracodawców, szkolenia, zezwolenia na pracę oraz przesłane CV i certyfikaty.",
  fullDialogLog:
    "Każda firma, która go otworzy lub pobierze dokument, pojawi się w twoim dzienniku dostępu. Możesz to wyłączyć w dowolnym momencie, a wyłącza się też, gdy ukryjesz kartę.",
  makeVisible: "Udostępnij",
  showDialogTitle: "Pokazać twoją kartę w wyszukiwarce pracowników?",
  showDialogBody:
    "Pracodawcy i agencje rekrutacyjne zobaczą twoją kartę bez imienia i nazwiska, zdjęcia, danych kontaktowych i dokumentów. Możesz ją wyłączyć w dowolnym momencie, a raz w roku zapytamy cię, czy ma pozostać.",
  consentWording: "Treść zgody",
  documentVersion: (title: string, version: number) => `${title}, wersja ${version}`,
  draft: "Wersja robocza",
  confirm: "Potwierdź",
} satisfies Translation<typeof en>;

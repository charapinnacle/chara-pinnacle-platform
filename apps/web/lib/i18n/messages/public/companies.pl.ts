import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./companies";

export default {
  find: {
    title: "Znajdź firmy",
    lead: "Agencje rekrutacyjne i agencje pracy tymczasowej z płatnym planem partnerskim znajdują pracodawców, którzy potrzebują pracowników: pracodawców z publiczną stroną firmy i otwartymi zleceniami rekrutacyjnymi, według kraju docelowego, branży, zawodu i liczby pracowników.",
    findEmployers: "Znajdź pracodawców",
    findEmployersFor: (name: string) => `Znajdź pracodawców dla firmy <name>${name}</name>`,
    partnersOnly: "Wyszukiwanie pracodawców jest dla agencji rekrutacyjnych i agencji pracy tymczasowej wpisanych do katalogów partnerów.",
    signInOrRegister: "Zaloguj się kontem swojej agencji rekrutacyjnej lub agencji pracy tymczasowej, aby znaleźć pracodawców, albo zarejestruj swoją firmę.",
    signUpAsPartner: "Zarejestruj się jako agencja rekrutacyjna lub agencja pracy tymczasowej",
    whatTheSearchShows: "Co pokazuje wyszukiwanie",
    searchShows:
      "Pracodawców, którzy publikują stronę firmy, z ich publicznymi ofertami pracy, oraz otwarte zlecenia rekrutacyjne pasujące do krajów, które obsługuje firma, i zawodów, które podaje. Filtry kraju docelowego i branży są w każdym płatnym planie partnerskim; zawód, liczba pracowników i zapisane wyszukiwania w planach Professional i Enterprise.",
    ordering: "Wyniki są uporządkowane według ostatniej aktywności każdego pracodawcy, od najnowszej. Żaden pracodawca nie płaci za wyższą pozycję.",
    notNamedHeading: "Pracodawcy bez nazwy",
    notNamed: (label: string) =>
      `Pracodawca może opublikować zlecenie rekrutacyjne bez swojej nazwy. Zlecenie jest wtedy wyświetlane osobno jako „${label}”, z branżą i krajem docelowym, i nigdy obok strony firmy pracodawcy.`,
    contactOnlyByResponse: "Firmy kontaktują się z pracodawcami wyłącznie, odpowiadając na zlecenie rekrutacyjne, nigdy e-mailem ani telefonicznie z wyszukiwania.",
  },
  page: {
    editPage: "Edytuj stronę",
    reportCompany: "Zgłoś firmę",
    notAvailableTitle: "Strona niedostępna",
    notAvailable: "Ta strona firmy jest niedostępna",
    basedInLabel: "Siedziba",
    basedIn: (country: string) => `Siedziba: ${country}`,
    industry: "Branża",
    website: "Strona internetowa",
    aboutTheCompany: "O firmie",
    openVacancies: "Aktualne oferty pracy",
    noOpenVacancies: "Obecnie brak aktualnych ofert pracy",
    checkBackSoon: "Zajrzyj tu wkrótce.",
    newestVacancies: (shown: number, total: number) => `Najnowsze oferty pracy: ${formatCount(shown, "pl")} z ${formatCount(total, "pl")}.`,
    place: (city: string, country: string) => `${city}, ${country}`,
    posted: (date: string) => `Opublikowano <date>${date}</date>`,
    jobOrders: "Zlecenia rekrutacyjne",
    jobOrdersForPartner:
      "Zapotrzebowanie na pracowników, które ta firma opublikowała dla agencji rekrutacyjnych i agencji pracy tymczasowej. Otwórz zlecenie, aby sprawdzić, czy Twoja firma może odpowiedzieć.",
    jobOrdersForVisitor:
      "Zapotrzebowanie na pracowników, które ta firma opublikowała dla agencji rekrutacyjnych i agencji pracy tymczasowej; szczegóły widzą po zalogowaniu.",
    newestJobOrders: (shown: number, total: number) => `Najnowsze zlecenia rekrutacyjne: ${formatCount(shown, "pl")} z ${formatCount(total, "pl")}.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "pl")}</count> ${plural("pl", count, { one: "pracownik", few: "pracowników", many: "pracowników", other: "pracownika" })} · Opublikowano <date>${date}</date>`,
  },
} satisfies Translation<typeof en>;

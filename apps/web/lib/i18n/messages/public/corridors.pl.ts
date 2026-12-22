import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./corridors";

export default {
  workersAvailable: "Dostępni pracownicy",
  recruitmentPartners: "Partnerzy rekrutacyjni",
  staffingPartners: "Partnerzy pracy tymczasowej",
  signInToSee: "Zaloguj się, aby zobaczyć dostępnych pracowników",
  fewerThan: (min: number) => `Mniej niż ${min}`,
  notShownYet: "Na razie niewidoczne",
  figuresAsOf: (date: string) => `Stan danych: ${date}.`,
  seeNetwork: (country: string) => `Zobacz sieć kadrową: ${country}`,
  to: "–",
  pair: (source: string, destination: string) => `${source} – ${destination}`,
  index: {
    title: "Korytarze kadrowe",
    lead: "Skąd partnerzy rekrutacyjni i partnerzy pracy tymczasowej z katalogów pozyskują pracowników i dla jakich krajów rekrutują. Każda liczba pochodzi z profili i ogłoszeń samych partnerów.",
    threshold: (min: number) =>
      `Korytarz jest wymieniany, gdy liczba działających w nim partnerów wynosi co najmniej ${min}. Liczby mniejsze niż ${min} są pokazywane jako „Mniej niż ${min}”, a dostępni pracownicy to przedział widoczny dla zalogowanych użytkowników, gdy liczba partnerów zgłaszających pracowników w tym korytarzu wynosi co najmniej ${min}.`,
    filter: "Filtruj korytarze",
    destinationCountry: "Kraj docelowy",
    allDestinations: "Wszystkie kraje docelowe",
    sourceCountry: "Kraj pochodzenia",
    allSources: "Wszystkie kraje pochodzenia",
    applyFilters: "Zastosuj filtry",
    noMatchTitle: "Żaden korytarz nie pasuje do tych krajów",
    noneTitle: "Na razie brak korytarzy do pokazania",
    noMatchText: "Wybierz inny kraj albo pokaż wszystkie korytarze.",
    noneText: (min: number) => `Korytarz jest pokazywany, gdy liczba działających w nim partnerów z katalogu wynosi co najmniej ${min}.`,
    showEvery: "Pokaż wszystkie korytarze",
    corridors: "Korytarze",
  },
  corridor: {
    description: (source: string, destination: string) =>
      `Partnerzy rekrutacyjni i partnerzy pracy tymczasowej, którzy pozyskują pracowników z kraju pochodzenia dla pracodawców w kraju docelowym. Kraj pochodzenia: ${source}. Kraj docelowy: ${destination}.`,
    figures: "Dane korytarza",
    industries: "Branże",
    suppressed: (min: number) => `W tym korytarzu działa mniej niż ${min} partnerów z katalogu, więc jego dane nie są jeszcze pokazywane.`,
    seeRecruitment: "Zobacz partnerów rekrutacyjnych",
    seeStaffing: "Zobacz partnerów pracy tymczasowej",
    footnote: (min: number) =>
      `Liczby mniejsze niż ${min} są pokazywane jako „Mniej niż ${min}”. Dostępni pracownicy to przedział z ogłoszeń niedawno potwierdzonych przez partnerów, widoczny dla zalogowanych użytkowników, gdy liczba partnerów zgłaszających tu pracowników wynosi co najmniej ${min}.`,
  },
  network: {
    breadcrumb: (country: string) => `Sieć: ${country}`,
    title: (country: string) => `Sieć kadrowa: ${country}`,
    description: (country: string) =>
      `Partnerzy rekrutacyjni i partnerzy pracy tymczasowej obsługujący pracodawców w tym kraju, według branży i zawodu. Kraj: ${country}.`,
    emptyTitle: (country: string) => `Brak sieci do pokazania: ${country}`,
    emptyText: (min: number) => `Branża jest pokazywana, gdy liczba obsługujących ją tutaj partnerów z katalogu wynosi co najmniej ${min}.`,
    seeAll: "Zobacz wszystkie korytarze",
    occupationsIn: (industry: string) => `Zawody w branży: ${industry}`,
    recruitmentBySource: "Agencje rekrutacyjne według kraju, z którego pozyskują pracowników",
    staffingByBase: "Agencje pracy tymczasowej według kraju siedziby",
    countryCompanies: (country: string, count: number) =>
      `${country}: ${formatCount(count, "pl")} ${plural("pl", count, { one: "firma", few: "firmy", many: "firm", other: "firmy" })}`,
    noCountry: (min: number) => `Na razie brak kraju, w którym liczba firm wynosi co najmniej ${min}`,
    footnote: (min: number) =>
      `Liczby mniejsze niż ${min} są pokazywane jako „Mniej niż ${min}”, a branże, zawody i kraje, w których liczba partnerów jest mniejsza niż ${min}, nie są wymieniane. Dostępni pracownicy są widoczni dla zalogowanych użytkowników. Interaktywna mapa sieci pojawi się później.`,
  },
} satisfies Translation<typeof en>;

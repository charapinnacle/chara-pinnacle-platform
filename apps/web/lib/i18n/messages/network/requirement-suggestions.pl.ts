import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-suggestions";

export default {
  criteria: {
    industry: { met: "Działa w twojej branży", notMet: "Nie podaje twojej branży" },
    recruitment_type: {
      met: "Oferuje potrzebny ci rodzaj rekrutacji",
      notMet: "Nie oferuje potrzebnego ci rodzaju rekrutacji",
    },
    capacity: {
      met: "Aktualne wpisy pokrywają potrzebną ci liczbę pracowników w każdym zawodzie",
      notMet: "Aktualne wpisy nie pokrywają potrzebnej ci liczby pracowników w każdym zawodzie",
    },
    available_before_start: {
      met: "Do twojej daty rozpoczęcia w każdym zawodzie dostępna jest wystarczająca liczba pracowników",
      notMet: "Do twojej daty rozpoczęcia nie w każdym zawodzie dostępna jest wystarczająca liczba pracowników",
    },
  },
  noSuggestions: {
    none: (countries: string) => `Brak jeszcze partnerów z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
    recruitment: (countries: string) =>
      `Brak jeszcze partnerów rekrutacyjnych z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
    staffing: (countries: string) =>
      `Brak jeszcze partnerów pracy tymczasowej z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
    both: (countries: string) =>
      `Brak jeszcze partnerów rekrutacyjnych ani partnerów pracy tymczasowej z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
  },
  serves: (countries: string) => `Obsługiwane kraje: ${countries}`,
  recruits: (occupations: string) => `Rekrutuje do zawodów: ${occupations}`,
  supplies: (occupations: string) => `Zapewnia pracowników w zawodach: ${occupations}`,
  availableFrom: (available: string, date: string) => `Dostępnych: ${available} od ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} od ${date}`,
  noListing: (occupations: string) => `brak wpisów: ${occupations}`,
  separator: ". ",
  coverageSeparator: "; ",
  kinds: {
    staffing: "Agencja pracy tymczasowej",
    recruitmentAlsoStaffing: "Agencja rekrutacyjna, oferuje też pracę tymczasową",
    recruitment: "Agencja rekrutacyjna",
  },
  count: (count: number) => `Sugerowani partnerzy: ${formatCount(count, "pl")}.`,
  countMore: (count: number) =>
    `Sugerowani partnerzy: ${formatCount(count, "pl")}. Pasuje więcej partnerów; pozostałych szukaj w katalogach.`,
  planDisclosure:
    "Nikt nie może zapłacić za wyższą pozycję. Wpisy o dostępności, z których korzystają kryteria liczby pracowników i daty rozpoczęcia, partner może dodawać tylko w ramach limitu swojego planu.",
  criteriaMet: "Spełnione kryteria",
  criteriaNotMet: "Niespełnione kryteria",
  criteriaMetBy: (name: string) => `Kryteria spełnione przez: ${name}`,
  criteriaNotMetBy: (name: string) => `Kryteria niespełnione przez: ${name}`,
  availabilityConfirmed: (date: string) => `Dostępność potwierdzona <time>${date}</time>`,
  emptyDescription: "Poszukaj partnerów w katalogach albo wróć później.",
  recruitmentPartners: "Partnerzy rekrutacyjni",
  staffingPartners: "Partnerzy pracy tymczasowej",
  suggestedPartners: "Sugerowani partnerzy",
} satisfies Translation<typeof en>;

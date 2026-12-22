import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search";

const B = BRAND_NAME;

export default {
  title: "Znajdź swoją kolejną szansę zawodową",
  ignored: "Niektóre opcje wyszukiwania zostały pominięte",
  activeFilters: "Aktywne filtry",
  removeFilter: "Usuń filtr",
  chips: {
    keyword: (value: string) => `Słowo kluczowe: ${value}`,
    country: (name: string) => `Kraj: ${name}`,
    city: (name: string) => `Miasto: ${name}`,
    employer: (name: string) => `Pracodawca: ${name}`,
    experience: (years: number) =>
      `Moje doświadczenie: ${years} ${plural("pl", years, { one: "rok", few: "lata", many: "lat", other: "roku" })}`,
    occupation: (name: string) => `Zawód: ${name}`,
    industry: (name: string) => `Branża: ${name}`,
    employmentType: (type: string) => `Rodzaj zatrudnienia: ${type}`,
    recruitment: (value: string) => `Rekrutacja: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `Minimalne wynagrodzenie: ${amount} ${currency} ${period}`,
    accommodation: "Zapewnione zakwaterowanie",
    visaSupport: "Wsparcie wizowe",
  },
  results: {
    noMatch: "Żadna oferta pracy nie pasuje do wyszukiwania",
    noneYet: "Nie ma jeszcze otwartych ofert pracy",
    tryFewer: "Użyj mniejszej liczby filtrów lub innego słowa kluczowego.",
    checkBack: "Zajrzyj tu wkrótce.",
    clearFilters: "Wyczyść filtry",
    shown: (count: number) =>
      plural("pl", count, {
        one: `Wyświetlono ${formatCount(count, "pl")} ofertę pracy`,
        few: `Wyświetlono ${formatCount(count, "pl")} oferty pracy`,
        many: `Wyświetlono ${formatCount(count, "pl")} ofert pracy`,
        other: `Wyświetlono ${formatCount(count, "pl")} oferty pracy`,
      }),
    shownWithMore: (count: number) =>
      plural("pl", count, {
        one: `Wyświetlono ${formatCount(count, "pl")} ofertę pracy, więcej na następnej stronie`,
        few: `Wyświetlono ${formatCount(count, "pl")} oferty pracy, więcej na następnej stronie`,
        many: `Wyświetlono ${formatCount(count, "pl")} ofert pracy, więcej na następnej stronie`,
        other: `Wyświetlono ${formatCount(count, "pl")} oferty pracy, więcej na następnej stronie`,
      }),
    posted: (date: string) => `Dodano <time>${date}</time>`,
    viewApplication: "Zobacz aplikację",
    viewApplicationOf: (title: string) => `Zobacz aplikację: ${title}`,
    showMore: "Pokaż więcej ofert pracy",
    firstPage: "Wróć do pierwszej strony",
  },
  heading: {
    place: (place: string) => `Oferty pracy: ${place}`,
    occupationInPlace: (occupation: string, place: string) => `Oferty pracy: ${occupation} – ${place}`,
  },
  browse: {
    openVacancies: (count: number) => `Otwarte oferty pracy od pracodawców na ${B}: ${formatCount(count, "pl")}.`,
    alsoSearchedAs: (words: string) => `Wyszukiwane również jako: ${words}.`,
    relatedSearches: "Powiązane wyszukiwania",
    moreFilters: "Szukaj z większą liczbą filtrów",
  },
  vacancy: {
    moreVacancies: "Więcej ofert pracy",
    report: "Zgłoś",
    reportVacancy: "Zgłoś tę ofertę pracy",
    reportCompany: "Zgłoś tę firmę",
    notAvailable: "Oferta pracy niedostępna",
    noLongerAvailable: "Ta oferta pracy jest już niedostępna",
  },
} satisfies Translation<typeof en>;

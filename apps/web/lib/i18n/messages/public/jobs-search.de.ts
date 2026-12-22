import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search";

const B = BRAND_NAME;

export default {
  title: "Finden Sie Ihre nächste Chance",
  ignored: "Einige Suchoptionen wurden ignoriert",
  activeFilters: "Aktive Filter",
  removeFilter: "Filter entfernen",
  chips: {
    keyword: (value: string) => `Stichwort: ${value}`,
    country: (name: string) => `Land: ${name}`,
    city: (name: string) => `Stadt: ${name}`,
    employer: (name: string) => `Arbeitgeber: ${name}`,
    experience: (years: number) => `Meine Berufserfahrung: ${years} ${plural("de", years, { one: "Jahr", other: "Jahre" })}`,
    occupation: (name: string) => `Beruf: ${name}`,
    industry: (name: string) => `Branche: ${name}`,
    employmentType: (type: string) => `Beschäftigungsart: ${type}`,
    recruitment: (value: string) => `Rekrutierung: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `Mindestgehalt: ${amount} ${currency} ${period}`,
    accommodation: "Unterkunft gestellt",
    visaSupport: "Visa-Unterstützung angeboten",
  },
  results: {
    noMatch: "Keine Stellen entsprechen Ihrer Suche",
    noneYet: "Es gibt noch keine offenen Stellen",
    tryFewer: "Versuchen Sie es mit weniger Filtern oder einem anderen Stichwort.",
    checkBack: "Schauen Sie bald wieder vorbei.",
    clearFilters: "Filter zurücksetzen",
    shown: (count: number) =>
      plural("de", count, { one: `${formatCount(count, "de")} Stelle angezeigt`, other: `${formatCount(count, "de")} Stellen angezeigt` }),
    shownWithMore: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} Stelle angezeigt, weitere auf der nächsten Seite`,
        other: `${formatCount(count, "de")} Stellen angezeigt, weitere auf der nächsten Seite`,
      }),
    posted: (date: string) => `Veröffentlicht am <time>${date}</time>`,
    viewApplication: "Bewerbung ansehen",
    viewApplicationOf: (title: string) => `Bewerbung ansehen: ${title}`,
    showMore: "Weitere Stellen anzeigen",
    firstPage: "Zurück zur ersten Seite",
  },
  heading: {
    place: (place: string) => `Stellenangebote: ${place}`,
    occupationInPlace: (occupation: string, place: string) => `Stellenangebote: ${occupation} – ${place}`,
  },
  browse: {
    openVacancies: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} offene Stelle von Arbeitgebern auf ${B}.`,
        other: `${formatCount(count, "de")} offene Stellen von Arbeitgebern auf ${B}.`,
      }),
    alsoSearchedAs: (words: string) => `Auch gesucht als: ${words}.`,
    relatedSearches: "Ähnliche Suchen",
    moreFilters: "Mit weiteren Filtern suchen",
  },
  vacancy: {
    moreVacancies: "Weitere Stellen",
    report: "Melden",
    reportVacancy: "Diese Stelle melden",
    reportCompany: "Dieses Unternehmen melden",
    notAvailable: "Stelle nicht verfügbar",
    noLongerAvailable: "Diese Stelle ist nicht mehr verfügbar",
  },
} satisfies Translation<typeof en>;

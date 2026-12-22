import { type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./corridors";

export default {
  workersAvailable: "Verfügbare Arbeitskräfte",
  recruitmentPartners: "Vermittlungspartner",
  staffingPartners: "Zeitarbeitspartner",
  signInToSee: "Melden Sie sich an, um verfügbare Arbeitskräfte zu sehen",
  fewerThan: (min: number) => `Weniger als ${min}`,
  notShownYet: "Noch nicht angezeigt",
  figuresAsOf: (date: string) => `Stand: ${date}.`,
  seeNetwork: (country: string) => `Arbeitskräftenetzwerk ansehen: ${country}`,
  to: "–",
  pair: (source: string, destination: string) => `${source} – ${destination}`,
  index: {
    title: "Arbeitskräftekorridore",
    lead: "Woher gelistete Personalvermittler und Zeitarbeitsunternehmen Arbeitskräfte gewinnen und für welche Länder sie rekrutieren. Jede Zahl stammt aus den eigenen Profilen und Angeboten der Partner.",
    threshold: (min: number) =>
      `Ein Korridor wird gelistet, sobald ${min} oder mehr Partner darin tätig sind. Zahlen unter ${min} werden als „Weniger als ${min}“ angezeigt, und die verfügbaren Arbeitskräfte sind eine Spanne, die angemeldeten Nutzern angezeigt wird, sobald ${min} oder mehr Partner Arbeitskräfte im Korridor anbieten.`,
    filter: "Korridore filtern",
    destinationCountry: "Zielland",
    allDestinations: "Alle Zielländer",
    sourceCountry: "Herkunftsland",
    allSources: "Alle Herkunftsländer",
    applyFilters: "Filter anwenden",
    noMatchTitle: "Kein Korridor passt zu diesen Ländern",
    noneTitle: "Noch keine Korridore vorhanden",
    noMatchText: "Wählen Sie ein anderes Land oder zeigen Sie alle Korridore an.",
    noneText: (min: number) => `Ein Korridor wird angezeigt, sobald ${min} oder mehr gelistete Partner darin tätig sind.`,
    showEvery: "Alle Korridore anzeigen",
    corridors: "Korridore",
  },
  corridor: {
    description: (source: string, destination: string) =>
      `Personalvermittler und Zeitarbeitsunternehmen, die Arbeitskräfte aus dem Herkunftsland für Arbeitgeber im Zielland gewinnen. Herkunftsland: ${source}. Zielland: ${destination}.`,
    figures: "Zahlen des Korridors",
    industries: "Branchen",
    suppressed: (min: number) => `In diesem Korridor sind weniger als ${min} gelistete Partner tätig, daher werden seine Zahlen noch nicht angezeigt.`,
    seeRecruitment: "Vermittlungspartner ansehen",
    seeStaffing: "Zeitarbeitspartner ansehen",
    footnote: (min: number) =>
      `Zahlen unter ${min} werden als „Weniger als ${min}“ angezeigt. Die verfügbaren Arbeitskräfte sind eine Spanne aus den Angeboten, die Partner kürzlich bestätigt haben, und werden angemeldeten Nutzern angezeigt, sobald ${min} oder mehr Partner hier Arbeitskräfte anbieten.`,
  },
  network: {
    breadcrumb: (country: string) => `Netzwerk: ${country}`,
    title: (country: string) => `Arbeitskräftenetzwerk: ${country}`,
    description: (country: string) =>
      `Personalvermittler und Zeitarbeitsunternehmen, die Arbeitgeber in diesem Land bedienen, nach Branche und Beruf. Land: ${country}.`,
    emptyTitle: (country: string) => `Noch kein Netzwerk vorhanden: ${country}`,
    emptyText: (min: number) => `Eine Branche wird angezeigt, sobald ${min} oder mehr gelistete Partner sie hier bedienen.`,
    seeAll: "Alle Korridore ansehen",
    occupationsIn: (industry: string) => `Berufe in der Branche: ${industry}`,
    recruitmentBySource: "Personalvermittler nach dem Land, aus dem sie Arbeitskräfte gewinnen",
    staffingByBase: "Zeitarbeitsunternehmen nach dem Land ihres Sitzes",
    countryCompanies: (country: string, count: number) => `${country}: ${formatCount(count, "de")} Unternehmen`,
    noCountry: (min: number) => `Noch kein Land mit ${min} oder mehr Unternehmen`,
    footnote: (min: number) =>
      `Zahlen unter ${min} werden als „Weniger als ${min}“ angezeigt, und Branchen, Berufe und Länder mit weniger als ${min} Partnern werden nicht aufgeführt. Verfügbare Arbeitskräfte werden angemeldeten Nutzern angezeigt. Eine interaktive Karte des Netzwerks folgt später.`,
  },
} satisfies Translation<typeof en>;

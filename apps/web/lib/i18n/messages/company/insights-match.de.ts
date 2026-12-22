import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match";

export default {
  intro:
    "Sagen Sie uns, was Sie brauchen, und sehen Sie die Arbeitskräfte und Partnerunternehmen auf der Plattform, die dazu passen, und warum. Das Matching nutzt die strukturierten Daten von Profilen und Angeboten nach dokumentierten Regeln, für jedes Unternehmen gleich.",
  runGone: "Dieses Matching ist nicht mehr verfügbar. Matchings werden 90 Tage aufbewahrt; führen Sie es unten erneut aus.",
  unavailableForOrg: "CHARA Match ist für diese Organisation nicht verfügbar.",
  kindLabels: { worker: "Arbeitskräfte", recruitment_partner: "Vermittlungspartner", staffing_partner: "Zeitarbeitspartner" },
  noMatches: {
    worker: "Keine passenden Arbeitskräfte",
    recruitment_partner: "Keine passenden Vermittlungspartner",
    staffing_partner: "Keine passenden Zeitarbeitspartner",
  },
  disclaimer:
    "Treffer beruhen auf den Profildaten, die Arbeitskräfte und Unternehmen eingegeben haben. Sie garantieren weder Verfügbarkeit noch eine erfolgreiche Einstellung.",
  whyThisMatch: "Warum dieser Treffer",
  score: (score: number) => `Übereinstimmung: ${formatCount(score, "de")} von 100`,
  matches: "Treffer",
  workersLater:
    "Die Profile der Arbeitskräfte hinter dieser Zahl können angesehen werden, sobald die Suche nach Arbeitskräften auf der Plattform verfügbar ist.",
  unavailable: "Diese Treffer sind für diese Organisation nicht verfügbar.",
  tryAnother: "Versuchen Sie einen anderen Beruf, ein anderes Zielland oder eine andere Rekrutierungsart.",
  showMore: "Weitere Treffer anzeigen",
  backToFirst: "Zurück zur ersten Seite",
  networkTitle: "Potenzielles Arbeitskräftenetzwerk",
  noWorkforce: "Diese Partner haben für das Startdatum noch keine Arbeitskräfte angegeben",
  workforceListed: (range: string) => `${range} Arbeitskräfte, die diese Partner als verfügbar angegeben haben`,
  sourceCountries: (names: string) => `Verfügbare Herkunftsländer: ${names}`,
  noSourceCountries: "Noch keine Herkunftsländer angegeben",
  viewMatches: "Treffer ansehen",
  fewerMatchingWorkers: (threshold: number) => `Weniger als ${formatCount(threshold, "de")} passende Arbeitskräfte`,
  matchingWorkers: (count: number) =>
    plural("de", count, { one: `${formatCount(count, "de")} passende Arbeitskraft`, other: `${formatCount(count, "de")} passende Arbeitskräfte` }),
  recruitmentPartners: (count: number) => `${formatCount(count, "de")} Vermittlungspartner`,
  staffingPartners: (count: number) => `${formatCount(count, "de")} Zeitarbeitspartner`,
  points: (points: number) => `${formatCount(points, "de")} ${plural("de", points, { one: "Punkt", other: "Punkte" })}`,
  reasons: {
    worksAs: (occupation: string) => `Beruf: ${occupation}`,
    supplies: (occupation: string) => `Liefert Arbeitskräfte: ${occupation}`,
    mayWorkIn: (countries: string) => `Arbeitserlaubnis: ${countries}`,
    wantsToWorkIn: (countries: string) => `Möchte arbeiten in: ${countries}`,
    serves: (countries: string) => `Bedient: ${countries}`,
    sourcesFrom: (countries: string) => `Rekrutiert Arbeitskräfte aus: ${countries}`,
    worksIn: (industry: string) => `Branche: ${industry}`,
    workforceByStart: (range: string) => `${range} Arbeitskräfte bis zum Startdatum als verfügbar angegeben`,
    availableNow: "Sofort verfügbar",
    availableFrom: (date: string) => `Verfügbar ab ${date}`,
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./statistics";

export default {
  title: "Statistiken",
  intro: "Bewerbungen nach Phase, nur als Anzahl. Die Tage sind in UTC, beide einschließlich, höchstens 366.",
  introWithPartners: "Bewerbungen nach Phase, Partnersuchen und das Partnernetzwerk, nur als Anzahl. Die Tage sind in UTC, beide einschließlich, höchstens 366.",
  from: "Von",
  to: "Bis",
  show: "Anzeigen",
  partnerSearches: "Partnersuchen",
  partnerNetwork: "Partnernetzwerk",
  partnerNetworkIntro:
    "Partnerorganisationen, ihre Prüfung und Moderation, Suchen, Speicherungen und Follows pro Zeitraum, mit eigenem Datumsbereich und Zeitraum. Ein Wert unter der Datenschutzschwelle wird nicht angezeigt.",
  stages: {
    caption: (from: string, to: string) => `Bewerbungen, erstellt vom ${from} bis ${to}`,
    stage: "Phase",
    applications: "Bewerbungen",
    allStages: "Alle Phasen",
  },
  searches: {
    kinds: {
      recruitment: "Suchen nach Vermittlungspartnern",
      staffing: "Suchen nach Zeitarbeitspartnern",
      available_workforce: "Suchen nach verfügbaren Arbeitskräften",
      employers: "Suchen nach Arbeitgebern",
    },
    caption: (label: string, from: string, to: string) => `${label} vom ${from} bis ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} ohne Ergebnisse nach Zielland vom ${from} bis ${to}`,
    searches: "Suchen",
    count: "Anzahl",
    share: "Anteil",
    withResults: "Mit mindestens einem Ergebnis",
    withoutResults: "Ohne Ergebnisse",
    all: "Alle Suchen",
    destination: "Zielland",
    searchesWithoutResults: "Suchen ohne Ergebnisse",
    noDestination: (min: number) => `Kein Zielland hat ${min} oder mehr Suchen ohne Ergebnisse.`,
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-analytics";

export default {
  title: "Analysen",
  description: {
    employer: "Wie Ihr Unternehmen mit Partnern im Netzwerk arbeitet: nur Zahlen, nie welcher Partner gehandelt hat.",
    partner: "Wie sich Ihr Unternehmen im Partnernetzwerk entwickelt: nur Zahlen, nie wer Ihr Profil angesehen oder gehandelt hat.",
  },
  periodLabel: "Zeitraum",
  periods: { "7d": "Letzte 7 Tage", "30d": "Letzte 30 Tage", "90d": "Letzte 90 Tage", "12m": "Letzte 12 Monate" },
  metrics: {
    partner: {
      profile_views: "Profilaufrufe",
      inquiries: "Erhaltene Anfragen",
      invitations: "Erhaltene Einladungen",
      responses: "Gesendete Angebote",
      selections: "Auswahlen",
      submissions: "Vorgeschlagene Kandidaten",
      hires: "Einstellungen",
    },
    employer: {
      profile_views: "Profilaufrufe",
      inquiries: "Gesendete Anfragen",
      invitations: "Gesendete Einladungen",
      responses: "Erhaltene Angebote",
      selections: "Ausgewählte Partner",
      submissions: "Erhaltene Kandidaten",
      hires: "Einstellungen",
    },
  },
  fewerThan: (threshold: number) => `weniger als ${threshold}`,
  comparePlans: "Tarife vergleichen",
  notInPlan: {
    title: "Ihr Tarif enthält keine Analysen",
    partner: "Die kostenpflichtigen Tarife zählen Profilaufrufe, Einladungen und Angebote.",
    employer: "Die kostenpflichtigen Tarife zählen die Einladungen, die Sie senden, die Angebote, die Sie erhalten, und die Kandidaten, die Partner vorschlagen.",
    ownerCanChange: "Ein Inhaber oder Administrator Ihres Unternehmens kann den Tarif ändern.",
  },
  noActivity: {
    title: "Noch keine Aktivität",
    partner: "Zahlen erscheinen am Tag, nachdem Arbeitgeber oder Partner mit Ihrem Profil interagiert haben.",
    employer: "Zahlen erscheinen am Tag, nachdem Sie Partner eingeladen oder Partner auf Ihren Bedarf geantwortet haben.",
    updateProfile: "Profil aktualisieren",
  },
  downloadCsv: "CSV herunterladen",
  breakdownsInProfessional: "Aufschlüsselungen nach Land und Beruf sind im Tarif Professional enthalten.",
  byCountry: {
    title: "Nach Land",
    partner: "Das Land des Unternehmens, das Ihr Profil angesehen oder mit Ihnen interagiert hat.",
    employer: "Das Land des Partners, der mit Ihnen interagiert hat.",
    rowHeader: "Land",
  },
  byOccupation: {
    title: "Nach Beruf",
    description: "Die Berufe des Personalbedarfs. Ein Bedarf für mehrere Berufe zählt bei jedem davon.",
    rowHeader: "Beruf",
  },
  profileViewNote: "Ein Profilaufruf wird pro Unternehmen und Tag einmal gezählt. Niemand sieht, wer Ihr Profil angesehen hat.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `Eine Zahl unter ${threshold} wird als „${fewerThan}“ angezeigt, sodass sich daraus kein Unternehmen erkennen lässt.`,
  totals: "Gesamt",
  periodRange: (from: string, to: string) => `${from} bis ${to}`,
  metric: "Kennzahl",
  count: "Anzahl",
  nothingToBreakDown: "In diesem Zeitraum gibt es nichts aufzuschlüsseln.",
  exportRefusals: {
    notFound: "Nicht gefunden",
    notInPlan: "Ihr Tarif enthält keinen Export der Analysen. Enterprise enthält ihn.",
  },
} satisfies Translation<typeof en>;

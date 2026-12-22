import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-employer";

export default {
  emptyTitle: "Es wurden noch keine Kandidaten vorgeschlagen",
  emptyDescription: "Von den ausgewählten Partnern vorgeschlagene Kandidaten erscheinen hier, sobald der jeweilige Kandidat dem Vorschlag zustimmt.",
  seeSelectedPartners: "Für diesen Bedarf ausgewählte Partner ansehen",
  noMatch: "Keine Kandidaten entsprechen diesem Filter",
  clearFilter: "Filter zurücksetzen",
  pagination: "Seitennavigation",
  previousPage: "Vorherige Seite",
  pageOf: (page: number, last: number) => `Seite ${page} von ${last}`,
  nextPage: "Nächste Seite",
  heading: "Vorgeschlagene Kandidaten",
  noneYet: "Es wurden noch keine Kandidaten vorgeschlagen. Die Kandidaten eines ausgewählten Partners erscheinen hier, sobald sie zustimmen.",
  submittedCount: (count: number) =>
    `${formatCount(count, "de")} ${count === 1 ? "Kandidat" : "Kandidaten"} von Partnern vorgeschlagen.`,
  byPartner: (partner: string, count: string) => `Vorgeschlagen von ${partner}: ${count}`,
  seeSubmitted: "Vorgeschlagene Kandidaten ansehen",
} satisfies Translation<typeof en>;

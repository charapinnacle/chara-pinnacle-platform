import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-employer";

export default {
  emptyTitle: "Nie zgłoszono jeszcze żadnych kandydatów",
  emptyDescription: "Kandydaci proponowani przez wybranych przez ciebie partnerów pojawią się tutaj, gdy każdy z nich zaakceptuje zgłoszenie.",
  seeSelectedPartners: "Zobacz partnerów wybranych do tego zapotrzebowania",
  noMatch: "Żaden kandydat nie pasuje do tego filtra",
  clearFilter: "Wyczyść filtr",
  pagination: "Paginacja",
  previousPage: "Poprzednia strona",
  pageOf: (page: number, last: number) => `Strona ${page} z ${last}`,
  nextPage: "Następna strona",
  heading: "Zgłoszeni kandydaci",
  noneYet: "Nie zgłoszono jeszcze żadnych kandydatów. Kandydaci wybranego partnera pojawią się tutaj po wyrażeniu zgody.",
  submittedCount: (count: number) =>
    `Zgłoszeni przez partnerów: ${formatCount(count, "pl")} ${plural("pl", count, { one: "kandydat", few: "kandydaci", many: "kandydatów", other: "kandydata" })}.`,
  byPartner: (partner: string, count: string) => `Zgłasza ${partner}: ${count}`,
  seeSubmitted: "Zobacz zgłoszonych kandydatów",
} satisfies Translation<typeof en>;

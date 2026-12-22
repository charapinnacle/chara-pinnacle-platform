import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-employer";

export default {
  emptyTitle: "Zatím nebyli předloženi žádní kandidáti",
  emptyDescription: "Kandidáti navržení vámi vybranými partnery se tu zobrazí, jakmile každý kandidát předložení schválí.",
  seeSelectedPartners: "Zobrazit partnery vybrané pro tento požadavek",
  noMatch: "Tomuto filtru neodpovídají žádní kandidáti",
  clearFilter: "Zrušit filtr",
  pagination: "Stránkování",
  previousPage: "Předchozí stránka",
  pageOf: (page: number, last: number) => `Stránka ${page} z ${last}`,
  nextPage: "Další stránka",
  heading: "Předložení kandidáti",
  noneYet: "Zatím nebyli předloženi žádní kandidáti. Kandidáti vybraného partnera se tu zobrazí, jakmile to schválí.",
  submittedCount: (count: number) =>
    `Předloženo partnery: ${formatCount(count, "cs")} ${plural("cs", count, { one: "kandidát", few: "kandidáti", many: "kandidáta", other: "kandidátů" })}.`,
  byPartner: (partner: string, count: string) => `Předkládá ${partner}: ${count}`,
  seeSubmitted: "Zobrazit předložené kandidáty",
} satisfies Translation<typeof en>;

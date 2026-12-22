import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-employer";

export default {
  emptyTitle: "Dar nepateiktas nė vienas kandidatas",
  emptyDescription: "Jūsų atrinktų partnerių pasiūlyti kandidatai atsiras čia, kai kiekvienas kandidatas patvirtins savo kandidatūros pateikimą.",
  seeSelectedPartners: "Peržiūrėti šiam poreikiui atrinktus partnerius",
  noMatch: "Šį filtrą atitinkančių kandidatų nėra",
  clearFilter: "Išvalyti filtrą",
  pagination: "Puslapiai",
  previousPage: "Ankstesnis puslapis",
  pageOf: (page: number, last: number) => `Puslapis ${page} iš ${last}`,
  nextPage: "Kitas puslapis",
  heading: "Pateikti kandidatai",
  noneYet: "Dar nepateiktas nė vienas kandidatas. Atrinkto partnerio kandidatai atsiras čia, kai jie patvirtins.",
  submittedCount: (count: number) =>
    `Partnerių pateikta: ${formatCount(count, "lt")} ${plural("lt", count, { one: "kandidatas", few: "kandidatai", many: "kandidato", other: "kandidatų" })}.`,
  byPartner: (partner: string, count: string) => `Pateikė ${partner}: ${count}`,
  seeSubmitted: "Peržiūrėti pateiktus kandidatus",
} satisfies Translation<typeof en>;

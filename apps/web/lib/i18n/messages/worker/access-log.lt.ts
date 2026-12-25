import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./access-log";

export default {
  couldNotLoad: "Nepavyko įkelti prieigos žurnalo",
  notLoaded: "Jūsų prieigos žurnalo nepavyko įkelti",
  retry: "Bandyti dar kartą",
  previousPage: "Ankstesnis puslapis",
  nextPage: "Kitas puslapis",
  page: (page: number) => `Puslapis ${page}`,
  emptyTitle: "Jūsų dokumentų dar neatidarė nė viena organizacija",
  emptyDescription: "Kai organizacija atidaro dokumentą, kurį pateikėte su paraiška, jis rodomas čia.",
  formerOrganisation: "Buvusi organizacija",
  deletedDocument: "Ištrintas dokumentas",
  fullProfile: "Jūsų visas profilis",
  purposes: {
    application_review: "Paraiškos peržiūra",
    submission_review: "Kandidato pateikimas",
    full_profile: "Visas profilis darbuotojų paieškoje",
    full_profile_view: "Visas profilis darbuotojų paieškoje",
  },
  caption: "Kada organizacijos atidarė jūsų dokumentus, naujausi pirmiausia",
  columns: { organisation: "Organizacija", document: "Dokumentas", dateTime: "Data ir laikas", purpose: "Paskirtis" },
  report: "Pranešimas",
  reportSuspicious: "Pranešti apie įtartiną prieigą",
  reportTarget: (document: string, organisation: string) => `(${document}, ${organisation})`,
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-board";

export default {
  loadError: "Uchazeče se nepodařilo načíst",
  newBadge: "Nový",
  select: (name: string) => `Vybrat: ${name}`,
  stageNotChanged: "Fáze nebyla změněna",
  stageChangedTo: (stage: string) => `Fáze změněna na „${stage}“`,
  movedTo: (name: string, stage: string) => `${name}: přesunuto do fáze „${stage}“`,
  pipelineBoard: "Nástěnka průběhu výběru",
  noApplicants: "Žádní uchazeči",
  showAllInList: (count: number) => `Zobrazit všechny v seznamu (${count})`,
  documents: (count: number) =>
    `${count} ${plural("cs", count, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
  move: "Přesunout",
  moveName: (name: string) => `Přesunout: ${name}`,
  moveNameTo: (name: string) => `Kam přesunout: ${name}`,
  changeStage: "Změnit fázi",
  exportCsv: "Exportovat CSV",
  exportFailed: "Export se nezdařil",
  csvDownloaded: "Soubor CSV byl stažen",
  documentNotOpened: "Dokument se nepodařilo otevřít",
  downloadStarting: "Stahování začíná",
  open: "Otevřít",
} satisfies Translation<typeof en>;

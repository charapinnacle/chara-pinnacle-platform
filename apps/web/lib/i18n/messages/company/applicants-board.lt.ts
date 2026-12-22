import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-board";

export default {
  loadError: "Nepavyko įkelti kandidatų",
  newBadge: "Naujas",
  select: (name: string) => `Pasirinkti: ${name}`,
  stageNotChanged: "Etapas nepakeistas",
  stageChangedTo: (stage: string) => `Etapas pakeistas į „${stage}“`,
  movedTo: (name: string, stage: string) => `${name}: perkelta į etapą „${stage}“`,
  pipelineBoard: "Atrankos eigos lenta",
  noApplicants: "Kandidatų nėra",
  showAllInList: (count: number) => `Rodyti visus sąraše (${count})`,
  documents: (count: number) =>
    `${count} ${plural("lt", count, { one: "dokumentas", few: "dokumentai", many: "dokumento", other: "dokumentų" })}`,
  move: "Perkelti",
  moveName: (name: string) => `Perkelti: ${name}`,
  moveNameTo: (name: string) => `Kur perkelti: ${name}`,
  changeStage: "Keisti etapą",
  exportCsv: "Eksportuoti CSV",
  exportFailed: "Eksportuoti nepavyko",
  csvDownloaded: "CSV failas atsisiųstas",
  documentNotOpened: "Dokumento atidaryti nepavyko",
  downloadStarting: "Pradedamas atsisiuntimas",
  open: "Atidaryti",
} satisfies Translation<typeof en>;

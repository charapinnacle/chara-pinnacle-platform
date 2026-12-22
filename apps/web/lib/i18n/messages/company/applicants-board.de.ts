import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-board";

export default {
  loadError: "Die Bewerber konnten nicht geladen werden",
  newBadge: "Neu",
  select: (name: string) => `${name} auswählen`,
  stageNotChanged: "Die Phase wurde nicht geändert",
  stageChangedTo: (stage: string) => `Phase geändert zu „${stage}“`,
  movedTo: (name: string, stage: string) => `${name} verschoben nach „${stage}“`,
  pipelineBoard: "Board des Bewerbungsprozesses",
  noApplicants: "Keine Bewerber",
  showAllInList: (count: number) => `Alle ${count} in der Liste anzeigen`,
  documents: (count: number) => `${count} ${plural("de", count, { one: "Dokument", other: "Dokumente" })}`,
  move: "Verschieben",
  moveName: (name: string) => `${name} verschieben`,
  moveNameTo: (name: string) => `${name} verschieben nach`,
  changeStage: "Phase ändern",
  exportCsv: "CSV exportieren",
  exportFailed: "Der Export ist fehlgeschlagen",
  csvDownloaded: "Die CSV-Datei wurde heruntergeladen",
  documentNotOpened: "Das Dokument wurde nicht geöffnet",
  downloadStarting: "Ihr Download beginnt",
  open: "Öffnen",
} satisfies Translation<typeof en>;

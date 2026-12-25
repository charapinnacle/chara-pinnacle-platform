import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-board";

export default {
  loadError: "Nie udało się wczytać kandydatów",
  newBadge: "Nowy",
  select: (name: string) => `Zaznacz: ${name}`,
  stageNotChanged: "Etap nie został zmieniony",
  stageChangedTo: (stage: string) => `Etap zmieniony na „${stage}”`,
  movedTo: (name: string, stage: string) => `${name}: przeniesiono do etapu „${stage}”`,
  pipelineBoard: "Tablica etapów rekrutacji",
  noApplicants: "Brak kandydatów",
  showAllInList: (count: number) => `Pokaż wszystkich na liście (${count})`,
  documents: (count: number) =>
    `${count} ${plural("pl", count, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
  move: "Przenieś",
  moveName: (name: string) => `Przenieś: ${name}`,
  moveNameTo: (name: string) => `Dokąd przenieść: ${name}`,
  changeStage: "Zmień etap",
  exportCsv: "Eksportuj CSV",
  exportFailed: "Eksport nie powiódł się",
  csvDownloaded: "Plik CSV został pobrany",
  documentNotOpened: "Nie udało się otworzyć dokumentu",
  downloadStarting: "Pobieranie się rozpoczyna",
  open: "Otwórz",
} satisfies Translation<typeof en>;

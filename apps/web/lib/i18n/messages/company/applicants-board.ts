import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/applicants-board.lt";
import ar from "#translations/company/applicants-board.ar";
import pl from "#translations/company/applicants-board.pl";
import cs from "#translations/company/applicants-board.cs";
import de from "#translations/company/applicants-board.de";

// The applicant controls that load with the page: the board and its cards, the selection boxes, the New badge, the
// export and the document buttons, the Change stage button and the error of the list.
export const en = {
  loadError: "The applicants could not be loaded",
  newBadge: "New",
  select: (name: string) => `Select ${name}`,
  stageNotChanged: "The stage was not changed",
  stageChangedTo: (stage: string) => `Stage changed to ${stage}`,
  movedTo: (name: string, stage: string) => `${name} moved to ${stage}`,
  pipelineBoard: "Pipeline board",
  noApplicants: "No applicants",
  showAllInList: (count: number) => `Show all ${count} in the list`,
  documents: (count: number) => `${count} ${plural("en", count, { one: "document", other: "documents" })}`,
  move: "Move",
  moveName: (name: string) => `Move ${name}`,
  moveNameTo: (name: string) => `Move ${name} to`,
  changeStage: "Change stage",
  exportCsv: "Export CSV",
  exportFailed: "The export failed",
  csvDownloaded: "The CSV file was downloaded",
  documentNotOpened: "The document was not opened",
  downloadStarting: "Your download is starting",
  open: "Open",
};

export const applicantsBoardMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./applicants-board.lt"),
  ar: () => import("./applicants-board.ar"),
  pl: () => import("./applicants-board.pl"),
  cs: () => import("./applicants-board.cs"),
  de: () => import("./applicants-board.de"),
});

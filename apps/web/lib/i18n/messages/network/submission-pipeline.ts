import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-pipeline.lt";
import ar from "#translations/network/submission-pipeline.ar";
import pl from "#translations/network/submission-pipeline.pl";
import cs from "#translations/network/submission-pipeline.cs";
import de from "#translations/network/submission-pipeline.de";

// The employer's list and board of submitted candidates, with the bulk change of their stage, its review and its result.
export const en = {
  select: (name: string) => `Select ${name}`,
  board: "Board",
  column: (stage: string, count: number) => `${stage}, ${count}`,
  noCandidates: "No candidates",
  submittedCandidates: "Submitted candidates",
  bulk: {
    notChanged: "The stage was not changed",
    decline: (stage: string) => `Decline (${stage})`,
    moveTo: (stage: string) => `Move to ${stage}`,
    label: "Bulk actions",
    selected: (count: number) => `${count} selected`,
    action: "Action",
    selectFirst: "Select candidates first",
    selectionRange: (max: number) => `Select between 1 and ${max} candidates`,
    chooseAction: "Choose an action",
    reasonLabel: "Reason (visible to the candidate)",
    chooseReason: "Choose a reason",
    otherReasonLabel: "Other reason (visible to the candidate)",
    noteLabel: "Note (visible to the candidate)",
    reasonHelp: (min: number, counter: string) =>
      `At least ${min} characters. The candidates see this text, the partners do not. ${counter}.`,
    noteHelp: (counter: string) => `Optional. The candidates see this text, the partners do not. ${counter}.`,
    review: "Review",
    result: (moved: number, skipped: number) => `${moved} moved, ${skipped} skipped`,
    dismiss: "Dismiss",
    reviewTitle: "Review the bulk action",
    candidates: (count: number) => `${count} ${count === 1 ? "candidate" : "candidates"}`,
    selectedCandidates: "Selected candidates",
    newStage: "New stage",
    visibleToCandidate: "Visible to the candidate",
    noNote: "No note",
    skipped:
      "Candidates who withdrew, and candidates who cannot move to this stage from their current one, are skipped. Each moved candidate is told by email; the partner sees the new stage but never the note.",
    cancel: "Cancel",
    confirm: "Confirm",
  },
};

export const submissionPipelineMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-pipeline.lt"),
  ar: () => import("./submission-pipeline.ar"),
  pl: () => import("./submission-pipeline.pl"),
  cs: () => import("./submission-pipeline.cs"),
  de: () => import("./submission-pipeline.de"),
});

import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/applicants-stage.lt";
import ar from "#translations/company/applicants-stage.ar";
import pl from "#translations/company/applicants-stage.pl";
import cs from "#translations/company/applicants-stage.cs";
import de from "#translations/company/applicants-stage.de";

// The forms that change applicants: the stage change of one applicant, the bulk change with its review and result, and the
// internal note.
export const en = {
  noteLabel: "Note (visible to the candidate)",
  otherReasonLabel: "Other reason (visible to the candidate)",
  reasonLabel: "Reason (visible to the candidate)",
  applicant: "Applicant",
  newStage: "New stage",
  noNote: "No note",
  notSelectedFinal: "A decision of Not selected is final. The candidate is told by email.",
  toldByEmail: "The candidate is told by email.",
  back: "Back",
  confirm: "Confirm",
  cancel: "Cancel",
  review: "Review",
  chooseStage: "Choose a stage",
  chooseReason: "Choose a reason",
  noteHelpOptional: (counter: string) => `Optional. The candidate sees this text. ${counter}.`,
  noteHelp: (counter: string) => `The candidate sees this text. ${counter}.`,
  bulk: {
    decline: (stage: string) => `Decline (${stage})`,
    moveTo: (stage: string) => `Move to ${stage}`,
    applicant: "Applicant",
    label: "Bulk actions",
    selected: (count: number) => `${count} selected`,
    action: "Action",
    selectFirst: "Select applicants first",
    noActionFits: "No action fits all the selected applicants",
    chooseAction: "Choose an action",
    noteHelpOptional: (counter: string) => `Optional. The candidates see this text. ${counter}.`,
    noteHelp: (counter: string) => `The candidates see this text. ${counter}.`,
    reviewTitle: "Review the bulk action",
    applicants: (count: number) => `${count} ${plural("en", count, { one: "applicant", other: "applicants" })}`,
    selectedApplicants: "Selected applicants",
    visibleToCandidate: "Visible to the candidate",
    notSelectedFinal: "A decision of Not selected is final. Each candidate is told by email, and this cannot be undone.",
    toldByEmail: "Each candidate is told by email.",
    result: (updated: number, refused: number) => `${updated} updated, ${refused} refused`,
    dismiss: "Dismiss",
  },
  note: {
    notAdded: "The note was not added",
    added: "Note added",
    label: "Add an internal note",
    add: "Add note",
    help: (visibility: string, counter: string) => `${visibility} ${counter}.`,
  },
};

export const applicantsStageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./applicants-stage.lt"),
  ar: () => import("./applicants-stage.ar"),
  pl: () => import("./applicants-stage.pl"),
  cs: () => import("./applicants-stage.cs"),
  de: () => import("./applicants-stage.de"),
});

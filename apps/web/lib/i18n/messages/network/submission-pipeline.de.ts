import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-pipeline";

export default {
  select: (name: string) => `${name} auswählen`,
  board: "Board",
  column: (stage: string, count: number) => `${stage}, ${count}`,
  noCandidates: "Keine Kandidaten",
  submittedCandidates: "Vorgeschlagene Kandidaten",
  bulk: {
    notChanged: "Die Phase wurde nicht geändert",
    decline: (stage: string) => `Absagen („${stage}“)`,
    moveTo: (stage: string) => `Verschieben nach „${stage}“`,
    label: "Sammelaktionen",
    selected: (count: number) => `${count} ausgewählt`,
    action: "Aktion",
    selectFirst: "Wählen Sie zuerst Kandidaten aus",
    selectionRange: (max: number) => `Wählen Sie zwischen 1 und ${max} Kandidaten aus`,
    chooseAction: "Aktion wählen",
    reasonLabel: "Grund (für den Kandidaten sichtbar)",
    chooseReason: "Grund wählen",
    otherReasonLabel: "Anderer Grund (für den Kandidaten sichtbar)",
    noteLabel: "Notiz (für den Kandidaten sichtbar)",
    reasonHelp: (min: number, counter: string) =>
      `Mindestens ${min} Zeichen. Die Kandidaten sehen diesen Text, die Partner nicht. ${counter}.`,
    noteHelp: (counter: string) => `Optional. Die Kandidaten sehen diesen Text, die Partner nicht. ${counter}.`,
    review: "Prüfen",
    result: (moved: number, skipped: number) => `${moved} verschoben, ${skipped} übersprungen`,
    dismiss: "Schließen",
    reviewTitle: "Sammelaktion prüfen",
    candidates: (count: number) => `${count} ${count === 1 ? "Kandidat" : "Kandidaten"}`,
    selectedCandidates: "Ausgewählte Kandidaten",
    newStage: "Neue Phase",
    visibleToCandidate: "Für den Kandidaten sichtbar",
    noNote: "Keine Notiz",
    skipped:
      "Kandidaten, die zurückgezogen haben, und Kandidaten, die aus ihrer aktuellen Phase nicht in diese Phase wechseln können, werden übersprungen. Jeder verschobene Kandidat wird per E-Mail benachrichtigt; der Partner sieht die neue Phase, aber nie die Notiz.",
    cancel: "Abbrechen",
    confirm: "Bestätigen",
  },
} satisfies Translation<typeof en>;

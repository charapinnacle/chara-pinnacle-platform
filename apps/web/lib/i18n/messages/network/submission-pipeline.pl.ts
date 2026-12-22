import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-pipeline";

export default {
  select: (name: string) => `Zaznacz: ${name}`,
  board: "Tablica",
  column: (stage: string, count: number) => `${stage}, ${count}`,
  noCandidates: "Brak kandydatów",
  submittedCandidates: "Zgłoszeni kandydaci",
  bulk: {
    notChanged: "Etap nie został zmieniony",
    decline: (stage: string) => `Odrzuć („${stage}”)`,
    moveTo: (stage: string) => `Przenieś do etapu „${stage}”`,
    label: "Działania zbiorcze",
    selected: (count: number) => `Zaznaczono: ${count}`,
    action: "Działanie",
    selectFirst: "Najpierw zaznacz kandydatów",
    selectionRange: (max: number) => `Zaznacz od 1 do ${max} kandydatów`,
    chooseAction: "Wybierz działanie",
    reasonLabel: "Powód (widoczny dla kandydata)",
    chooseReason: "Wybierz powód",
    otherReasonLabel: "Inny powód (widoczny dla kandydata)",
    noteLabel: "Notatka (widoczna dla kandydata)",
    reasonHelp: (min: number, counter: string) =>
      `Co najmniej ${min} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}. Kandydaci zobaczą ten tekst, partnerzy nie. ${counter}.`,
    noteHelp: (counter: string) => `Opcjonalnie. Kandydaci zobaczą ten tekst, partnerzy nie. ${counter}.`,
    review: "Sprawdź",
    result: (moved: number, skipped: number) => `Przeniesiono: ${moved}, pominięto: ${skipped}`,
    dismiss: "Zamknij",
    reviewTitle: "Sprawdź działanie zbiorcze",
    candidates: (count: number) =>
      `${count} ${plural("pl", count, { one: "kandydat", few: "kandydaci", many: "kandydatów", other: "kandydata" })}`,
    selectedCandidates: "Zaznaczeni kandydaci",
    newStage: "Nowy etap",
    visibleToCandidate: "Widoczne dla kandydata",
    noNote: "Brak notatki",
    skipped:
      "Kandydaci, którzy się wycofali, oraz kandydaci, których nie można przenieść do tego etapu z bieżącego, zostaną pominięci. Każdy przeniesiony kandydat zostanie powiadomiony e-mailem; partner zobaczy nowy etap, ale nigdy notatkę.",
    cancel: "Anuluj",
    confirm: "Potwierdź",
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-actions";

export default {
  notFound: "Nie znaleziono tego kandydata.",
  notes: {
    readOnly: "Twoja organizacja nie ma aktywnego płatnego planu, więc nie można dodawać notatek.",
    suspended: "Twoja organizacja jest zawieszona, więc nie można dodawać notatek.",
    invalid: "Nie udało się zapisać notatki. Sprawdź ją i spróbuj ponownie.",
    rateLimited: "Dzisiaj wprowadzono zbyt wiele zmian. Spróbuj ponownie jutro.",
  },
  documents: {
    unavailable: "Ten dokument nie jest już dostępny.",
    notScanned: "Ten plik jest jeszcze sprawdzany i nie można go jeszcze otworzyć.",
  },
  stages: {
    alreadyMoved: "Ten kandydat został już przeniesiony. Odśwież stronę, aby zobaczyć bieżący etap",
    suspended: "Twoja organizacja jest zawieszona, więc nie można zmieniać etapów.",
    readOnly: "Twoja organizacja nie ma aktywnego płatnego planu, więc nie można zmieniać etapów.",
    noShortlisting: "Twój plan nie obejmuje krótkiej listy.",
    noteTooLong: "Notatka jest za długa.",
    notAllowedFrom: (stage: string) => `Niedozwolone z etapu „${stage}”`,
    notAllowedFromCurrent: "Niedozwolone z bieżącego etapu",
  },
  export: {
    notFound: "Nie znaleziono",
    notInPlan: "Twój plan nie obejmuje eksportu do CSV.",
    tooManyRows: "Jest zbyt wielu kandydatów, aby wyeksportować ich jednocześnie. Filtruj według etapu.",
  },
  csvHeader: ["Kandydat", "Etap", "Data aplikacji", "Kompletność (%)", "Dokumenty"],
} satisfies Translation<typeof en>;

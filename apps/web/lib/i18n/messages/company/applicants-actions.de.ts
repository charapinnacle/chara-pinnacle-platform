import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-actions";

export default {
  notFound: "Dieser Bewerber wurde nicht gefunden.",
  notes: {
    readOnly: "Ihre Organisation hat keinen aktiven kostenpflichtigen Tarif, daher können keine Notizen hinzugefügt werden.",
    suspended: "Ihre Organisation ist gesperrt, daher können keine Notizen hinzugefügt werden.",
    invalid: "Die Notiz konnte nicht gespeichert werden. Prüfen Sie sie und versuchen Sie es erneut.",
    rateLimited: "Heute wurden zu viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
  },
  documents: {
    unavailable: "Dieses Dokument ist nicht mehr verfügbar.",
    notScanned: "Diese Datei wird noch geprüft und kann noch nicht geöffnet werden.",
  },
  stages: {
    alreadyMoved: "Dieser Bewerber wurde bereits verschoben. Laden Sie die Seite neu, um die aktuelle Phase zu sehen",
    suspended: "Ihre Organisation ist gesperrt, daher können keine Phasen geändert werden.",
    readOnly: "Ihre Organisation hat keinen aktiven kostenpflichtigen Tarif, daher können keine Phasen geändert werden.",
    noShortlisting: "Ihr Tarif umfasst die engere Wahl nicht.",
    noteTooLong: "Die Notiz ist zu lang.",
    notAllowedFrom: (stage: string) => `Aus „${stage}“ nicht erlaubt`,
    notAllowedFromCurrent: "Aus der aktuellen Phase nicht erlaubt",
  },
  export: {
    notFound: "Nicht gefunden",
    notInPlan: "Ihr Tarif umfasst den CSV-Export nicht.",
    tooManyRows: "Es gibt zu viele Bewerber für einen einzigen Export. Filtern Sie nach Phase.",
  },
  csvHeader: ["Kandidat", "Phase", "Beworben am", "Vollständigkeit (%)", "Dokumente"],
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-response";

export default {
  capacityRequired: "Geben Sie die Zahl der Arbeitskräfte ein, die Sie bereitstellen können.",
  availableFromRequired: "Geben Sie das Datum ein, ab dem Sie Arbeitskräfte bereitstellen können.",
  availableFromPast: "Das Datum darf nicht in der Vergangenheit liegen.",
  validDate: "Wählen Sie ein gültiges Datum.",
  feeModelRequired: "Wählen Sie ein Gebührenmodell.",
  currencyRequired: "Wählen Sie eine Währung aus der Liste.",
  feeModelForKind: "Wählen Sie eines der hier angebotenen Gebührenmodelle.",
  amountRequired: "Geben Sie den Betrag ein.",
  amountFormat: "Geben Sie einen Betrag über 0 mit höchstens 2 Nachkommastellen nach einem Punkt ein, zum Beispiel 1500 oder 1500.50.",
  amountTooHigh: "Der Betrag darf 9.999.999,99 nicht übersteigen.",
  percentRange: "Geben Sie einen Prozentsatz über 0 und höchstens 100 ein, zum Beispiel 12.5.",
  levelNeedsLanguage: "Wählen Sie die Sprache dieses Niveaus.",
  levelRange: "Wählen Sie ein Niveau von A1 bis C2.",
  yearsRange: "Geben Sie eine Anzahl von Jahren zwischen 0 und 50 ein.",
  daysRange: "Geben Sie eine Anzahl von Tagen zwischen 0 und 365 ein.",
  leadWeeksRange: "Geben Sie eine Anzahl von Wochen zwischen 1 und 104 ein.",
  assignmentWeeksRange: "Geben Sie eine Anzahl von Wochen zwischen 1 und 260 ein.",
  termRequired: {
    guaranteeDays: "Geben Sie die Garantiezeit in Tagen ein, 0, wenn es keine gibt.",
    assignmentWeeks: "Geben Sie an, wie viele Wochen der Einsatz dauert.",
  },
  tooLong: {
    timeline: (max: number) => `Der Zeitplan darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
    certificates: (max: number) => `Zertifikate und Tests dürfen höchstens ${formatCount(max, "de")} Zeichen haben.`,
    notes: (max: number) => `Die Anmerkungen dürfen höchstens ${formatCount(max, "de")} Zeichen haben.`,
    reason: (max: number) => `Der Grund darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
    note: (max: number) => `Die Notiz darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
  },
  documentTooLarge: "Wählen Sie eine PDF-Datei mit höchstens 15 MB.",
  documentNotPdf: "Wählen Sie eine PDF-Datei.",
  documentName: "Benennen Sie die Datei um: 5 bis 120 Zeichen, endend auf .pdf, ohne Schrägstriche.",
} satisfies Translation<typeof en>;

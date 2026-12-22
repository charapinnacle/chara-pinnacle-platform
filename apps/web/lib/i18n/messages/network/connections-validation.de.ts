import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-validation";

export default {
  inquiryTooShort: (min: number) => `Schreiben Sie mindestens ${formatCount(min, "de")} Zeichen, damit der Partner weiß, was Sie brauchen.`,
  inquiryTooLong: (max: number) => `Eine Anfrage hat höchstens ${formatCount(max, "de")} Zeichen.`,
  messageTooLong: (max: number) => `Eine Nachricht hat höchstens ${formatCount(max, "de")} Zeichen.`,
  noControlCharacters: "Entfernen Sie die Sonderzeichen.",
  selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
  quantityRange: (max: number) => `Geben Sie eine Anzahl von Arbeitskräften von 1 bis ${formatCount(max, "de")} ein.`,
  selectCountry: "Wählen Sie ein Land aus der Liste.",
  enterCity: "Geben Sie die Stadt oder Region ein.",
  cityTooLong: (max: number) => `Eine Stadt oder Region hat höchstens ${formatCount(max, "de")} Zeichen.`,
  enterStartDate: "Geben Sie das Startdatum ein.",
  invalidDate: "Wählen Sie ein gültiges Datum.",
  startDateInPast: "Das Startdatum darf nicht in der Vergangenheit liegen.",
  selectVacancy: "Wählen Sie eine Stelle aus.",
} satisfies Translation<typeof en>;

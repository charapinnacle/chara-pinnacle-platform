import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseRole: "Wählen Sie eine Rolle.",
  searchTooShort: "Geben Sie mindestens 3 Zeichen ein.",
  atMost: (count: number) => `Verwenden Sie höchstens ${count} Zeichen.`,
  atLeast: (count: number) => `Verwenden Sie mindestens ${count} Zeichen.`,
  enterReason: "Geben Sie den Grund an.",
  reasonTooShort: "Geben Sie einen Grund mit mindestens 10 Zeichen an.",
  reasonTooLong: (count: number) => `Der Grund darf höchstens ${count} Zeichen haben.`,
  invalidUserId: "Geben Sie eine gültige Nutzer-ID ein.",
  dateFormat: "Geben Sie ein Datum im Format Jahr-Monat-Tag ein.",
  startAfterEnd: "Das Startdatum darf nicht nach dem Enddatum liegen.",
  atMostDays: (days: number) => `Wählen Sie höchstens ${days} ${plural("de", days, { one: "Tag", other: "Tage" })}.`,
  choosePeriod: "Wählen Sie einen Zeitraum.",
  endAfterToday: "Das Enddatum darf nicht nach dem heutigen Tag liegen.",
  slugFormat: "Verwenden Sie Kleinbuchstaben, Ziffern und einzelne Bindestriche.",
  titleLength: "Geben Sie einen Titel mit 3 bis 200 Zeichen ein.",
  enterBody: "Geben Sie den Text des Dokuments ein.",
  bodyTooLong: "Der Text darf höchstens 200.000 Zeichen haben.",
  changeSummaryLength: "Beschreiben Sie die Änderung in 10 bis 1000 Zeichen.",
  confirmIdentity: "Bestätigen Sie, dass Sie die Identität dieser Person geprüft haben.",
} satisfies Translation<typeof en>;

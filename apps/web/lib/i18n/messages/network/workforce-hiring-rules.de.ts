import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-hiring-rules";

export default {
  errors: {
    chooseCountry: "Land wählen",
    enterNotice: "Geben Sie den Hinweis ein.",
    noticeTooShort: (min: number) => `Schreiben Sie einen Hinweis mit mindestens ${min} Zeichen`,
    noticeTooLong: (max: number) => `Der Hinweis darf höchstens ${formatCount(max, "de")} Zeichen haben`,
    noticeOneParagraph: "Schreiben Sie den Hinweis als einen Absatz ohne Zeilenumbrüche.",
    enterReference: "Geben Sie die Referenz des Rechtsgutachtens ein.",
    referenceTooLong: (max: number) => `Die Referenz darf höchstens ${max} Zeichen haben`,
    referenceOneLine: "Geben Sie die Referenz in einer Zeile ein.",
    chooseRule: "Wählen Sie eine Regel.",
    otherDestination: "Wählen Sie ein anderes Zielland als das Herkunftsland oder alle Zielländer.",
    reasonRange: "Geben Sie einen Grund mit 10 bis 500 Zeichen an.",
    noticeRange: (min: number, max: number) => `Schreiben Sie einen Hinweis mit ${min} bis ${formatCount(max, "de")} Zeichen`,
    referenceRange: (max: number) => `Geben Sie eine Referenz mit 1 bis ${max} Zeichen ein`,
    alreadyDeleted: "Diese Regel wurde bereits gelöscht.",
  },
  unchanged: "Nichts geändert. Um eine Prüfung festzuhalten, aktualisieren Sie die Referenz des Rechtsgutachtens.",
} satisfies Translation<typeof en>;

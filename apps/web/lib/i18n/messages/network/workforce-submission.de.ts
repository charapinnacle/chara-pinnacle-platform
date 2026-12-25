import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-submission";

export default {
  candidateEmailRequired: "Geben Sie die E-Mail-Adresse des Kandidaten ein.",
  candidateEmailInvalid: "Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.",
  candidateEmailTooLong: "Die E-Mail-Adresse darf höchstens 254 Zeichen haben.",
  noteTooLong: (max: number) => `Die Notiz darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
  shareConsentRequired: "Bestätigen Sie, dass Sie Ihr Profil und die ausgewählten Dokumente teilen möchten.",
  documentsAtMost: (max: number) => `Wählen Sie höchstens ${formatCount(max, "de")} ${plural("de", max, { one: "Dokument", other: "Dokumente" })}`,
} satisfies Translation<typeof en>;

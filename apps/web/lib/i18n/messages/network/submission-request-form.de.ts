import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-request-form";

export default {
  notSent: "Die Anfrage wurde nicht gesendet",
  sent: "Anfrage gesendet",
  alreadyWaiting: "Eine Anfrage an diese Adresse wartete bereits auf die Antwort des Kandidaten.",
  emailLabel: "E-Mail-Adresse des Kandidaten",
  emailHelp: (max: number) =>
    `Der Kandidat erhält die Anfrage an diese Adresse und beantwortet sie in seinem Konto als Arbeitskraft. Bis zu ${formatCount(max, "de")} Zeichen.`,
  noteLabel: "Notiz an den Kandidaten (optional)",
  noteHelp: (counter: string) => `Der Kandidat liest die Notiz, und nach seiner Zustimmung auch der Arbeitgeber. ${counter}.`,
  sending: "Wird gesendet",
  send: "Anfrage senden",
} satisfies Translation<typeof en>;

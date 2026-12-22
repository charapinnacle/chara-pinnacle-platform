import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./steps";

export default {
  journeys: {
    company: ["Unternehmen", "Sicherheit", "Fertig"],
    partner: ["Unternehmen", "Wo Sie tätig sind", "Was Sie anbieten", "Verpflichtungen", "Sicherheit", "Fertig"],
    worker: ["Ihr Profil", "Fertig"],
  },
  partnerHints: [
    "Name, Land und Registrierung",
    "Die Länder, mit denen Sie arbeiten",
    "Berufe und Art der Vermittlung",
    "Verpflichtung „Arbeitgeber zahlt“",
    "Bestätigung in zwei Schritten",
    "Zur Prüfung einreichen",
  ],
  stepOf: (step: number, total: number) => `Schritt ${step} von ${total}: `,
  done: "erledigt",
  moreInformationRequested: "Weitere Angaben angefordert",
  moreInformationRequestedNote: "weitere Angaben angefordert",
  settingUp: "Einrichtung Ihres Kontos",
  eachStepSaved: "Jeder Schritt wird gespeichert, wenn Sie fortfahren. Unser Team prüft Ihr Unternehmen, bevor es gelistet wird.",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings-forms";

export default {
  displayName: {
    notSaved: "Ihr Name wurde nicht gespeichert",
    saved: "Name gespeichert",
    label: "Ihr Name",
    saving: "Wird gespeichert...",
    save: "Speichern",
    tooLong: "Verwenden Sie höchstens 100 Zeichen.",
  },
  emailKinds: {
    notSaved: "Die E-Mail-Auswahl wurde nicht gespeichert",
    saved: "E-Mail-Auswahl gespeichert",
    legend: "E-Mail-Benachrichtigungen zu",
    save: "E-Mail-Auswahl speichern",
  },
} satisfies Translation<typeof en>;

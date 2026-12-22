import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-common";

export default {
  chooseCountry: "Land auswählen",
  saving: "Wird gespeichert...",
  cancel: "Abbrechen",
  edit: "Bearbeiten",
  remove: "Entfernen",
  removeQuestion: (name: string) => `„${name}“ entfernen?`,
  removedFromPassport: "Der Eintrag wird aus Ihrem CHARA Passport entfernt. Sie können ihn später wieder hinzufügen.",
  couldNotRemove: "Konnte nicht entfernt werden",
  optional: "Optional.",
} satisfies Translation<typeof en>;

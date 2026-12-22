import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-common";

export default {
  chooseCountry: "Wybierz kraj",
  saving: "Zapisywanie...",
  cancel: "Anuluj",
  edit: "Edytuj",
  remove: "Usuń",
  removeQuestion: (name: string) => `Usunąć „${name}”?`,
  removedFromPassport: "Wpis zostanie usunięty z twojego CHARA Passport. Możesz go później dodać ponownie.",
  couldNotRemove: "Nie udało się usunąć",
  optional: "Opcjonalnie.",
} satisfies Translation<typeof en>;

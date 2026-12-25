import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-common";

export default {
  chooseCountry: "Vyberte zemi",
  saving: "Ukládání...",
  cancel: "Zrušit",
  edit: "Upravit",
  remove: "Odebrat",
  removeQuestion: (name: string) => `Odebrat „${name}“?`,
  removedFromPassport: "Položka bude odebrána z vašeho CHARA Passport. Později ji můžete přidat znovu.",
  couldNotRemove: "Nepodařilo se odebrat",
  optional: "Nepovinné.",
} satisfies Translation<typeof en>;

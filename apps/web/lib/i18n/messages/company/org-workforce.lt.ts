import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-workforce";

export default {
  optional: "Neprivaloma",
  sectionsLabel: "Darbo jėgos profilio skiltys",
  statusSr: { done: ", užpildyta", todo: ", reikia jūsų dėmesio", optional: ", neprivaloma" },
  couldNotConfirm: "Nepavyko patvirtinti skelbimo",
  confirmed: (name: string) => `Skelbimas patvirtintas: ${name}`,
  confirm: "Patvirtinti",
} satisfies Translation<typeof en>;

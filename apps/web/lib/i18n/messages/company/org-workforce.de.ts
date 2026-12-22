import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-workforce";

export default {
  optional: "Optional",
  sectionsLabel: "Abschnitte des Personalprofils",
  statusSr: { done: ", erledigt", todo: ", erfordert Ihre Aufmerksamkeit", optional: ", optional" },
  couldNotConfirm: "Der Eintrag konnte nicht bestätigt werden",
  confirmed: (name: string) => `Eintrag bestätigt: ${name}`,
  confirm: "Bestätigen",
} satisfies Translation<typeof en>;

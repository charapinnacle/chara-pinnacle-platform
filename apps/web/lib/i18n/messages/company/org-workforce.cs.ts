import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-workforce";

export default {
  optional: "Nepovinné",
  sectionsLabel: "Sekce profilu pracovní síly",
  statusSr: { done: ", hotovo", todo: ", vyžaduje vaši pozornost", optional: ", nepovinné" },
  couldNotConfirm: "Záznam se nepodařilo potvrdit",
  confirmed: (name: string) => `Záznam potvrzen: ${name}`,
  confirm: "Potvrdit",
} satisfies Translation<typeof en>;

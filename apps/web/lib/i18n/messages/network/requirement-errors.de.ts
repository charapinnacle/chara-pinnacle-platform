import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-errors";

export default {
  list: "Die Personalbedarfe konnten nicht geladen werden",
  partners: "Die Partnervorschläge konnten nicht geladen werden",
} satisfies Translation<typeof en>;

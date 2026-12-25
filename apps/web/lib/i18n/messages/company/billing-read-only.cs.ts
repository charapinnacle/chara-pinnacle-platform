import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-read-only";

export default {
  ended: "Vaše předplatné skončilo. Dřívější uchazeče si můžete dál prohlížet, jejich změny ale vyžadují aktivní tarif.",
  choosePlan: "Vyberte tarif",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-read-only";

export default {
  ended: "Twoja subskrypcja się zakończyła. Wcześniejszych kandydatów nadal możesz przeglądać, a ich zmiana wymaga aktywnego planu.",
  choosePlan: "Wybierz plan",
} satisfies Translation<typeof en>;

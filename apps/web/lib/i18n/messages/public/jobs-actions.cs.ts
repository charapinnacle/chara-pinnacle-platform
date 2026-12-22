import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  applyNow: "Podat žádost",
  saveJob: "Uložit nabídku",
  saved: "Uloženo",
  savedToast: "Nabídka práce uložena",
  removedToast: "Nabídka práce odebrána z uložených",
  notChanged: "Vaše uložené nabídky práce se nezměnily",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./withdraw-application";

export default {
  button: "Stáhnout žádost",
  dialogTitle: "Stáhnout tuto žádost?",
  summary: (job: string, employer: string) => `Vaše žádost: ${job}, ${employer}.`,
  consequence: "Zaměstnavatel okamžitě ztratí přístup k vašim dokumentům. Dokud je nabídka otevřená, můžete se ucházet znovu.",
  cancel: "Zrušit",
  withdraw: "Stáhnout",
  withdrawing: "Stahování",
  withdrawn: "Žádost stažena",
  notWithdrawn: "Žádost nebyla stažena",
} satisfies Translation<typeof en>;

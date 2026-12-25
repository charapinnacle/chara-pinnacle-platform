import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./withdraw-application";

export default {
  button: "Atsiimti paraišką",
  dialogTitle: "Atsiimti šią paraišką?",
  summary: (job: string, employer: string) => `Jūsų paraiška: ${job}, ${employer}.`,
  consequence: "Darbdavys iš karto praras prieigą prie jūsų dokumentų. Kol darbo skelbimas galioja, galėsite vėl pateikti paraišką.",
  cancel: "Atšaukti",
  withdraw: "Atsiimti",
  withdrawing: "Atsiimama",
  withdrawn: "Paraiška atsiimta",
  notWithdrawn: "Paraiška neatsiimta",
} satisfies Translation<typeof en>;

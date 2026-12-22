import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-errors";

export default {
  jobOrders: "Die Personalaufträge konnten nicht geladen werden",
  jobOrder: "Der Personalauftrag konnte nicht geladen werden",
  responseForm: "Das Angebotsformular konnte nicht geladen werden",
  page: "Die Seite konnte nicht geladen werden",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-errors";

export default {
  jobOrders: "Náborové zakázky se nepodařilo načíst",
  jobOrder: "Náborovou zakázku se nepodařilo načíst",
  responseForm: "Formulář nabídky se nepodařilo načíst",
  page: "Stránku se nepodařilo načíst",
} satisfies Translation<typeof en>;

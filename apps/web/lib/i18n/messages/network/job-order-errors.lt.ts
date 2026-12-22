import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-errors";

export default {
  jobOrders: "Nepavyko įkelti darbo užsakymų",
  jobOrder: "Nepavyko įkelti darbo užsakymo",
  responseForm: "Nepavyko įkelti atsakymo formos",
  page: "Nepavyko įkelti puslapio",
} satisfies Translation<typeof en>;

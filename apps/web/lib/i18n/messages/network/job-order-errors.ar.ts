import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-errors";

export default {
  jobOrders: "تعذّر تحميل طلبات العمالة",
  jobOrder: "تعذّر تحميل طلب العمالة",
  responseForm: "تعذّر تحميل نموذج العرض",
  page: "تعذّر تحميل الصفحة",
} satisfies Translation<typeof en>;

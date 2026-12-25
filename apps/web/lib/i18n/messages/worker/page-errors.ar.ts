import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./page-errors";

export default {
  applications: "تعذّر تحميل طلبات التوظيف الخاصة بك",
  following: "تعذّر تحميل الشركات التي تتابعها",
  apply: "تعذّر تحميل نموذج التقديم",
  saved: "تعذّر تحميل الوظائف المحفوظة",
} satisfies Translation<typeof en>;

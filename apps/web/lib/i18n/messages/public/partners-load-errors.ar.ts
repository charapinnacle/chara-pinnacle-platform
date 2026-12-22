import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-load-errors";

export default {
  profile: "تعذّر تحميل الملف",
  recruitment: "تعذّر تحميل شركاء الاستقدام",
  staffing: "تعذّر تحميل شركاء توريد العمالة",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-company-page";

export default {
  failed: "لم تتغير صفحة الشركة",
  live: "صفحة شركتك منشورة الآن",
  view: "عرض صفحة شركتك",
  off: "صفحة شركتك متوقفة",
  offDescription: "تعرض صفحات الوظائف اسم شركتك دون رابط.",
  publicPage: "صفحة الشركة العامة",
  confirmTitle: "هل تريد تشغيل صفحة شركتك العامة؟",
  turnOffAnyTime: "يمكنك إيقافها في أي وقت، وعندها تختفي الصفحة فورًا.",
  cancel: "إلغاء",
  turnOn: "تشغيل",
} satisfies Translation<typeof en>;

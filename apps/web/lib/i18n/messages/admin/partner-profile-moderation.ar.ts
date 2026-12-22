import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-profile-moderation";

export default {
  statementOfReasons: "بيان الأسباب",
  hideHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى المالك والمسؤولين مع طريقة تقديم التظلم.`,
  showHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى المالك والمسؤولين.`,
  hide: "إخفاء ملف الشريك",
  show: "إظهار ملف الشريك مجددًا",
  hidden: "تم إخفاء ملف الشريك",
  shown: "يظهر ملف الشريك مجددًا",
  failure: "لم يُحفظ القرار",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-logo";

export default {
  fileRule: "صورة بصيغة PNG أو JPG أو WebP بحجم يصل إلى 1 ميغابايت، ويُفضّل أن تكون مربعة.",
  chooseType: "اختر صورة بصيغة PNG أو JPG أو WebP.",
  tooLarge: "اختر صورة لا يزيد حجمها على 1 ميغابايت.",
  notSaved: "لم يُحفظ الشعار",
  uploading: "جارٍ رفع الشعار…",
  notSent: "تعذّر إرسال الصورة. حاول مرة أخرى.",
  saved: "تم حفظ الشعار",
  notRemoved: "لم تتم إزالة الشعار",
  removed: "تمت إزالة الشعار",
  heading: "شعار الشركة",
  shownOn: "يظهر في صفحة شركتك وفي الأدلة.",
  replace: "استبدال الشعار",
  upload: "رفع الشعار",
  remove: "إزالة الشعار",
} satisfies Translation<typeof en>;

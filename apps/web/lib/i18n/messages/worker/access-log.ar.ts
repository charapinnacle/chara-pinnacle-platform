import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./access-log";

export default {
  couldNotLoad: "تعذّر تحميل سجل الوصول",
  notLoaded: "تعذّر تحميل سجل الوصول الخاص بك",
  retry: "إعادة المحاولة",
  previousPage: "الصفحة السابقة",
  nextPage: "الصفحة التالية",
  page: (page: number) => `الصفحة ${page}`,
  emptyTitle: "لم تفتح أي جهة مستنداتك بعد",
  emptyDescription: "عندما تفتح جهة مستندًا شاركته مع طلب توظيف، يظهر هنا.",
  formerOrganisation: "جهة سابقة",
  deletedDocument: "مستند محذوف",
  fullProfile: "ملفك الكامل",
  purposes: {
    application_review: "مراجعة طلب التوظيف",
    submission_review: "ترشيح مرشح",
    full_profile: "الملف الكامل في البحث عن عمال",
    full_profile_view: "الملف الكامل في البحث عن عمال",
  },
  caption: "مرات فتح الجهات لمستنداتك، الأحدث أولًا",
  columns: { organisation: "الجهة", document: "المستند", dateTime: "التاريخ والوقت", purpose: "الغرض" },
  report: "إبلاغ",
  reportSuspicious: "الإبلاغ عن وصول مريب",
  reportTarget: (document: string, organisation: string) => `إلى ${document} من قِبل ${organisation}`,
} satisfies Translation<typeof en>;

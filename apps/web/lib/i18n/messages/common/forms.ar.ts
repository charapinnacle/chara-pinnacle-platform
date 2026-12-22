import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./forms";

export default {
  countOf: (count: string, limit: string, noun: string) => `${count} من ${limit} ${noun}`,
  characterCount: (used: number, max: number) => `عدد الأحرف: ${formatCount(used, "ar")} من ${formatCount(max, "ar")}`,
  noMatch: "لا توجد نتائج مطابقة",
  showOptions: (label: string) => `عرض خيارات ${label}`,
  remove: (name: string) => `إزالة ${name}`,
  selectDate: "اختر تاريخًا",
  noDateChosen: "لم يُختر تاريخ",
  chooseDate: "اختر تاريخًا",
  previousMonth: "الشهر السابق",
  nextMonth: "الشهر التالي",
  month: "الشهر",
  year: "السنة",
  today: "اليوم",
  clear: "مسح",
  atLeastCharacters: (count: number) => `${count} أحرف على الأقل`,
  showPassword: "إظهار كلمة المرور",
  hidePassword: "إخفاء كلمة المرور",
  invalidField: "هذا الحقل غير صالح",
  thereIsAProblem: "توجد مشكلة",
  readFullText: "اقرأ النص الكامل",
  opensInNewTab: "(يفتح في علامة تبويب جديدة)",
  accountKinds: {
    worker: { label: "عامل", description: "ابحث عن عمل وقدّم على الوظائف." },
    company: { label: "صاحب عمل", description: "انشر الوظائف ووظّف." },
    recruitment_company: { label: "شركة استقدام", description: "ابحث عن مرشحين لأصحاب العمل. تُدرج بعد مراجعة فريقنا." },
    staffing_company: { label: "شركة توريد عمالة", description: "زوّد أصحاب العمل بالعمال. تُدرج بعد مراجعة فريقنا." },
  },
  kindIsFinal: `لا يمكن تغيير هذا الاختيار لاحقًا. لاستخدام ${BRAND_NAME} كعامل وكصاحب عمل معًا، سجّل حسابًا ثانيًا ببريد إلكتروني مختلف.`,
  organizationTypes: { employer: "صاحب عمل", recruitment_company: "شركة استقدام", staffing_company: "شركة توريد عمالة" },
  memberRoles: { owner: "المالك", admin: "مسؤول", member: "عضو" },
} satisfies Translation<typeof en>;

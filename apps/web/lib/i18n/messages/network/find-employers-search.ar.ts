import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers-search";

export default {
  filterEmployers: "تصفية أصحاب العمل",
  destination: "بلد الوجهة",
  anyDestination: "أي وجهة",
  noCountry: "لا يوجد بلد مطابق",
  industry: "القطاع",
  anyIndustry: "أي قطاع",
  occupation: "المهنة",
  anyOccupation: "أي مهنة",
  noOccupation: "لا توجد مهنة مطابقة",
  minWorkers: "عدد العمال المطلوب، على الأقل",
  availableOnProfessional: "متاح في باقة Professional.",
  seePlans: "عرض الباقات",
  searching: "جارٍ البحث...",
  showEmployers: "عرض أصحاب العمل",
  saveSearch: "حفظ البحث",
  notSaved: "لم يُحفظ البحث",
  saved: "حُفظ البحث",
  notDeleted: "لم يُحذف البحث المحفوظ",
  deleteLabel: (label: string) => `حذف البحث المحفوظ: ${label}`,
  deleted: "حُذف البحث المحفوظ",
  delete: "حذف",
  errors: {
    destination: "اختر بلد الوجهة من القائمة.",
    industry: "اختر قطاعًا من القائمة.",
    occupation: "اختر مهنة من القائمة.",
    workers: "أدخل عدد عمال من 1 إلى 100,000.",
    cursor: "رابط الصفحة غير صالح، لذا تُعرض الصفحة الأولى.",
  },
} satisfies Translation<typeof en>;

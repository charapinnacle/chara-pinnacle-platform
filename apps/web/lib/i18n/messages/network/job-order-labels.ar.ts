import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-labels";

export default {
  companyNotNamed: "شركة لم يُذكر اسمها",
  fewerThanResponses: (count: number) =>
    `أقل من ${formatCount(count, "ar")} ${plural("ar", count, { one: "عرض", two: "عرض", few: "عروض", many: "عرضًا", other: "عرض" })}`,
  responses: (count: number) =>
    plural("ar", count, {
      zero: `${formatCount(count, "ar")} عرض`,
      one: "عرض واحد",
      two: "عرضان",
      few: `${formatCount(count, "ar")} عروض`,
      many: `${formatCount(count, "ar")} عرضًا`,
      other: `${formatCount(count, "ar")} عرض`,
    }),
  reasons: {
    servedCountryMissing: (country: string) => `أضف ${country} إلى الدول التي تخدمها لرؤية طلب العمالة هذا.`,
    editCountries: "تعديل الدول التي تخدمها",
    occupationMissing: "أضف إحدى مهن طلب العمالة هذا إلى ملف القوى العاملة لديك لرؤيته.",
    editOccupations: "تعديل المهن التي تقدمها",
    planRequired: "تُعرض طلبات العمالة كاملة في باقة الشريك المدفوعة.",
    choosePlan: "اختر باقة",
  },
  shown: (count: number) => `طلبات العمالة المعروضة: ${formatCount(count, "ar")}`,
  shownMore: (count: number) => `طلبات العمالة المعروضة: ${formatCount(count, "ar")}، والمزيد في الصفحة التالية`,
} satisfies Translation<typeof en>;

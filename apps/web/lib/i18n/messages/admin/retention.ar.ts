import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention";

export default {
  intro: "تحذف عملية الاحتفاظ اليومية البيانات الأقدم من مدتها. يُطبَّق التغيير ابتداءً من العملية التالية ويُسجَّل مع المدة القديمة والجديدة والسبب الذي ذكرته.",
  empty: "لم تُحدَّد مدد احتفاظ",
  caption: "مدد الاحتفاظ",
  columns: { data: "البيانات", days: "الأيام", months: "الأشهر", actions: "الإجراءات" },
  migrationOnly: "تُغيَّر عبر الترحيل فقط",
  lessThanMonth: "أقل من شهر واحد",
  months: (count: number) =>
    plural("ar", count, {
      one: "شهر واحد",
      two: "شهران",
      few: `${formatCount(count, "ar")} أشهر`,
      many: `${formatCount(count, "ar")} شهرًا`,
      other: `${formatCount(count, "ar")} شهر`,
    }),
  period: (days: number, months: string) =>
    `${plural("ar", days, {
      one: "يوم واحد",
      two: "يومان",
      few: `${formatCount(days, "ar")} أيام`,
      many: `${formatCount(days, "ar")} يومًا`,
      other: `${formatCount(days, "ar")} يوم`,
    })} (${months})`,
  change: (label: string) => `تغيير<sr> ${label}</sr>`,
  failure: "لم تُحفظ مدة الاحتفاظ",
  nothingChanged: "لم يتغير شيء. أدخل مدة جديدة.",
  saved: (label: string) => `تم حفظ ${label}`,
  now: (period: string) => `المدة الآن: ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} ← ${to}`,
  shorterWarning: "تُحذف السجلات الأقدم من المدة الجديدة في عملية الاحتفاظ اليومية التالية ولا يمكن استعادتها.",
  back: "رجوع",
  save: "حفظ المدة",
  periodInDays: "المدة بالأيام",
  daysHint: "عدد صحيح من 1 إلى 3,650 يومًا (10 سنوات).",
  reviewChange: "مراجعة التغيير",
  errors: {
    reason: "اكتب سببًا من 10 إلى 500 حرف.",
    days: "أدخل عددًا صحيحًا من الأيام من 1 إلى 3,650.",
    notEditable: "لا يمكن تغيير هذه المدة هنا.",
  },
} satisfies Translation<typeof en>;

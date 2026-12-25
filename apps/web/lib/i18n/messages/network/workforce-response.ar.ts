import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-response";

export default {
  capacityRequired: "أدخل عدد العمال الذين يمكنك توفيرهم.",
  availableFromRequired: "أدخل التاريخ الذي يمكنك توفير العمال ابتداءً منه.",
  availableFromPast: "لا يمكن أن يكون التاريخ في الماضي.",
  validDate: "اختر تاريخًا صالحًا.",
  feeModelRequired: "اختر نموذج الرسوم.",
  currencyRequired: "اختر عملة من القائمة.",
  feeModelForKind: "اختر أحد نماذج الرسوم المعروضة هنا.",
  amountRequired: "أدخل المبلغ.",
  amountFormat: "أدخل مبلغًا أكبر من 0 بخانتين عشريتين على الأكثر، مثل 1500 أو 1500.50.",
  amountTooHigh: "لا يمكن أن يزيد المبلغ على 9,999,999.99.",
  percentRange: "أدخل نسبة مئوية أكبر من 0 ولا تزيد على 100، مثل 12.5.",
  levelNeedsLanguage: "اختر لغة هذا المستوى.",
  levelRange: "اختر مستوى من A1 إلى C2.",
  yearsRange: "أدخل عدد سنوات من 0 إلى 50.",
  daysRange: "أدخل عدد أيام من 0 إلى 365.",
  leadWeeksRange: "أدخل عدد أسابيع من 1 إلى 104.",
  assignmentWeeksRange: "أدخل عدد أسابيع من 1 إلى 260.",
  termRequired: {
    guaranteeDays: "أدخل فترة الضمان بالأيام، أو 0 إن لم توجد.",
    assignmentWeeks: "أدخل عدد أسابيع مدة التكليف.",
  },
  tooLong: {
    timeline: (max: number) => `يجب ألا يزيد الجدول الزمني على ${formatCount(max, "ar")} حرف.`,
    certificates: (max: number) => `يجب ألا تزيد الشهادات والاختبارات على ${formatCount(max, "ar")} حرف.`,
    notes: (max: number) => `يجب ألا تزيد الملاحظات على ${formatCount(max, "ar")} حرف.`,
    reason: (max: number) => `يجب ألا يزيد السبب على ${formatCount(max, "ar")} حرف.`,
    note: (max: number) => `يجب ألا تزيد الملاحظة على ${formatCount(max, "ar")} حرف.`,
  },
  documentTooLarge: "اختر ملف PDF لا يزيد حجمه على 15 ميغابايت.",
  documentNotPdf: "اختر ملف PDF.",
  documentName: "أعد تسمية الملف ليكون من 5 إلى 120 حرفًا وينتهي بـ .pdf دون شرطات مائلة.",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-validation";

export default {
  wholeNumber: (min: number, max: number) => `أدخل عددًا صحيحًا من ${formatCount(min, "ar")} إلى ${formatCount(max, "ar")}.`,
  titleTooLong: (max: number) =>
    `يجب ألا يزيد العنوان على ${formatCount(max, "ar")} ${plural("ar", max, { few: "أحرف", many: "حرفًا", other: "حرف" })}.`,
  cityTooLong: (max: number) =>
    `يجب ألا يزيد اسم المدينة أو المنطقة على ${formatCount(max, "ar")} ${plural("ar", max, { few: "أحرف", many: "حرفًا", other: "حرف" })}.`,
  skillsTooLong: (max: number) =>
    `يجب ألا تزيد المهارات على ${formatCount(max, "ar")} ${plural("ar", max, { few: "أحرف", many: "حرفًا", other: "حرف" })}.`,
  selectOccupation: "اختر مهنة من القائمة.",
  enterQuantity: "أدخل عدد العمال الذين تحتاجهم في هذه المهنة.",
  selectCountry: "اختر دولة من القائمة.",
  enterWorkers: "أدخل عدد العمال.",
  enterCity: "أدخل المدينة أو المنطقة.",
  selectIndustry: "اختر قطاعًا من القائمة.",
  destinationsMax: (max: number) => `أضف ${max} ${plural("ar", max, { few: "دول وجهة إضافية", other: "دولة وجهة إضافية" })} كحد أقصى.`,
  occupationsMin: "أضف مهنة واحدة على الأقل.",
  occupationsMax: (max: number) => `أضف ${max} ${plural("ar", max, { few: "مهن", many: "مهنة", other: "مهنة" })} كحد أقصى.`,
  enterStartDate: "أدخل تاريخ البدء.",
  validDate: "اختر تاريخًا صالحًا.",
  startInPast: "لا يمكن أن يكون تاريخ البدء في الماضي.",
  startTooLate: "اختر تاريخ بدء خلال السنوات الثلاث القادمة.",
  selectEmploymentType: "اختر نوع التوظيف.",
  selectCurrency: "اختر عملة من القائمة.",
  selectPayPeriod: "اختر فترة الدفع.",
  selectRecruitmentPreference: "اختر تفضيل الاستقدام.",
  choosePartnerNeed: "اختر ما إذا كنت تحتاج إلى شركاء القوى العاملة.",
  duplicateDestination: "هذه الدولة وجهة بالفعل.",
  duplicateOccupation: "هذه المهنة مدرجة بالفعل.",
  quantitiesSum: (total: number) => `يجب أن يكون مجموع الأعداد ${formatCount(total, "ar")}.`,
  prohibitedCriterion: "لا يجوز أن تشترط طلبات الاحتياج الجنس أو العمر أو الجنسية أو غيرها من الصفات الشخصية.",
} satisfies Translation<typeof en>;

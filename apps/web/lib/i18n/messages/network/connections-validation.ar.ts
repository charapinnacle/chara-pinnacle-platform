import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-validation";

export default {
  inquiryTooShort: (min: number) =>
    `اكتب استفسارًا لا يقل عن ${plural("ar", min, { zero: `${formatCount(min, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(min, "ar")} أحرف`, many: `${formatCount(min, "ar")} حرفًا`, other: `${formatCount(min, "ar")} حرف` })} حتى يعرف الشريك ما تحتاج إليه.`,
  inquiryTooLong: (max: number) =>
    `يجب ألا يزيد الاستفسار على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
  messageTooLong: (max: number) =>
    `يجب ألا تزيد الرسالة على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
  noControlCharacters: "أزل الرموز الخاصة.",
  selectOccupation: "اختر مهنة من القائمة.",
  quantityRange: (max: number) => `أدخل عدد العمال من 1 إلى ${formatCount(max, "ar")}.`,
  selectCountry: "اختر دولة من القائمة.",
  enterCity: "أدخل المدينة أو المنطقة.",
  cityTooLong: (max: number) =>
    `يجب ألا يزيد اسم المدينة أو المنطقة على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
  enterStartDate: "أدخل تاريخ البدء.",
  invalidDate: "اختر تاريخًا صالحًا.",
  startDateInPast: "لا يمكن أن يكون تاريخ البدء في الماضي.",
  selectVacancy: "اختر وظيفة.",
} satisfies Translation<typeof en>;

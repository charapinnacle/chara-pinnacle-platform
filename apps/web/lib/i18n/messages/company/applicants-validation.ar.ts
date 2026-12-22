import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-validation";

export default {
  chooseStage: "اختر مرحلة.",
  chooseReason: "اختر سببًا.",
  enterReason: "أدخل سببًا.",
  reasonMin: (min: number) =>
    `يجب ألا يقل السبب عن ${plural("ar", min, { zero: `${min} حرف`, one: "حرف واحد", two: "حرفين", few: `${min} أحرف`, many: `${min} حرفًا`, other: `${min} حرف` })}`,
  noteMax: (max: number) =>
    `يجب ألا تزيد الملاحظة على ${plural("ar", max, { zero: `${max} حرف`, one: "حرف واحد", two: "حرفين", few: `${max} أحرف`, many: `${max} حرفًا`, other: `${max} حرف` })}`,
  selectionRange: (max: number) => `حدّد من 1 إلى ${max} متقدم`,
  enterNote: "أدخل ملاحظة.",
  declineReasons: {
    position_filled: "تم شغل الوظيفة",
    qualifications_not_matching: "المؤهلات لا تطابق متطلبات هذا الدور",
    other: "أخرى",
  },
} satisfies Translation<typeof en>;

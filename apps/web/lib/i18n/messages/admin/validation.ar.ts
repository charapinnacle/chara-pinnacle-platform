import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseRole: "اختر دورًا.",
  searchTooShort: "أدخل 3 أحرف على الأقل.",
  atMost: (count: number) => `استخدم ${count} حرفًا على الأكثر.`,
  atLeast: (count: number) => `استخدم ${count} أحرف على الأقل.`,
  enterReason: "أدخل السبب.",
  reasonTooShort: "اكتب سببًا من 10 أحرف على الأقل.",
  reasonTooLong: (count: number) => `يمكن أن يتكون السبب من ${count} حرف على الأكثر.`,
  invalidUserId: "أدخل معرّف مستخدم صالحًا.",
  dateFormat: "أدخل التاريخ بصيغة السنة-الشهر-اليوم.",
  startAfterEnd: "يجب ألا يكون تاريخ البداية بعد تاريخ النهاية.",
  atMostDays: (days: number) =>
    `اختر ${plural("ar", days, { zero: `${days} يوم`, one: "يومًا واحدًا", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} على الأكثر.`,
  choosePeriod: "اختر فترة.",
  endAfterToday: "يجب ألا يكون تاريخ النهاية بعد اليوم.",
  slugFormat: "استخدم أحرفًا لاتينية صغيرة وأرقامًا وشرطات مفردة.",
  titleLength: "أدخل عنوانًا من 3 إلى 200 حرف.",
  enterBody: "أدخل نص المستند.",
  bodyTooLong: "يمكن أن يتكون النص من 200,000 حرف على الأكثر.",
  changeSummaryLength: "صف التغيير في 10 إلى 1000 حرف.",
  confirmIdentity: "أكّد أنك تحققت من هوية هذا الشخص.",
} satisfies Translation<typeof en>;

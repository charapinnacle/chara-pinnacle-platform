import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-skills";

export default {
  levelWithoutLanguage: "اختر لغة هذا المستوى.",
  levelFromList: "اختر مستوى من A1 إلى C2.",
  experienceRange: "أدخل عدد سنوات من 0 إلى 50.",
  certificatesTooLong: (max: number) => `يجب ألا تزيد الشهادات والاختبارات على ${formatCount(max, "ar")} حرف.`,
  controlCharacters: "أزل أحرف التحكم.",
  atLeastYears: (years: number) =>
    `خبرة لا تقل عن ${plural("ar", years, {
      zero: `${formatCount(years, "ar")} سنة`,
      one: "سنة واحدة",
      two: "سنتين",
      few: `${formatCount(years, "ar")} سنوات`,
      many: `${formatCount(years, "ar")} سنة`,
      other: `${formatCount(years, "ar")} سنة`,
    })}`,
} satisfies Translation<typeof en>;

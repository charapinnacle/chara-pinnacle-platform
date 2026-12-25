import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-terms";

export default {
  errors: {
    noteTooLong: (max: number) => `اكتب ${formatCount(max, "ar")} حرف كحد أقصى.`,
    noteCharacters: "احذف فواصل الأسطر والأحرف الخاصة.",
    placements: (max: number) => `أدخل عددًا صحيحًا من 0 إلى ${formatCount(max, "ar")}.`,
    countries: (max: number) => `يمكنك اختيار ${formatCount(max, "ar")} من البلدان كحد أقصى.`,
  },
  lines: {
    noGuarantee: "لا يوجد ضمان استبدال",
    freeReplacement: (days: number) =>
      `استبدال مجاني خلال ${plural("ar", days, {
        zero: `${formatCount(days, "ar")} يوم`,
        one: "يوم واحد",
        two: "يومين",
        few: `${formatCount(days, "ar")} أيام`,
        many: `${formatCount(days, "ar")} يومًا`,
        other: `${formatCount(days, "ar")} يوم`,
      })}`,
    shortestAssignment: (weeks: number) =>
      `أقصر مدة تعيين: ${plural("ar", weeks, {
        zero: `${formatCount(weeks, "ar")} أسبوع`,
        one: "أسبوع واحد",
        two: "أسبوعان",
        few: `${formatCount(weeks, "ar")} أسابيع`,
        many: `${formatCount(weeks, "ar")} أسبوعًا`,
        other: `${formatCount(weeks, "ar")} أسبوع`,
      })}`,
    placed: (count: number) => `العمال الذين تم توظيفهم في آخر 12 شهرًا: ${formatCount(count, "ar")}`,
    placedIn: (countries: string) => `بلدان التوظيف: ${countries}`,
    listSeparator: "، ",
  },
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boost-button";

export default {
  couldNotStart: "تعذّر بدء الدفع",
  opening: "جارٍ فتح صفحة الدفع...",
  boostProfile: "روّج ملفك",
  forDays: (days: number) =>
    `لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
} satisfies Translation<typeof en>;

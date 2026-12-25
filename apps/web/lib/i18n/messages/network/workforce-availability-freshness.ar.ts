import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-freshness";

export default {
  confirmedToday: "تم التأكيد اليوم.",
  confirmedYesterday: (date: string) => `تم التأكيد أمس، في ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `تم التأكيد قبل ${plural("ar", days, {
      zero: `${formatCount(days, "ar")} يوم`,
      one: "يوم واحد",
      two: "يومين",
      few: `${formatCount(days, "ar")} أيام`,
      many: `${formatCount(days, "ar")} يومًا`,
      other: `${formatCount(days, "ar")} يوم`,
    })}، في ${date}.`,
  hiddenFromSearch: "مخفي من البحث",
  confirmToShowAgain: "أكّد الإعلان لإظهاره مجددًا.",
  confirmWithin: (days: number) =>
    `أكّد الإعلان خلال ${plural("ar", days, {
      zero: `${formatCount(days, "ar")} يوم`,
      one: "يوم واحد",
      two: "يومين",
      few: `${formatCount(days, "ar")} أيام`,
      many: `${formatCount(days, "ar")} يومًا`,
      other: `${formatCount(days, "ar")} يوم`,
    })} ليبقى ظاهرًا.`,
  availableNow: (available: string, monthly: string) => `${available} متاح الآن، و${monthly} شهريًا`,
  availableFrom: (available: string, date: string, monthly: string) => `${available} متاح اعتبارًا من ${date}، و${monthly} شهريًا`,
  removalWarning: (names: string, total: number) =>
    `ستؤدي إزالة ${names} أيضًا إلى حذف إعلانات التوفر المرتبطة بها (${formatCount(total, "ar")}).`,
} satisfies Translation<typeof en>;

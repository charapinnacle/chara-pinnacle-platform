import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-workforce";

export default {
  failureTitle: "تعذّر البحث في القوى العاملة المتاحة",
  heading: "القوى العاملة المتاحة",
  intro:
    "من يستطيع توفير العمال الذين تحتاجهم في الوقت المناسب. لا تُحتسب إلا القوائم المؤكدة مؤخرًا، وتُحتسب القدرة الشهرية بشكل تناسبي. يظهر أولًا الشركاء الذين لديهم جميع العمال متاحين الآن، ثم الأحدث تأكيدًا.",
  formLabel: "البحث في القوى العاملة المتاحة",
  occupation: "المهنة",
  chooseOccupation: "اختر مهنة",
  noMatchingOccupation: "لا توجد مهنة مطابقة",
  destination: "الوجهة",
  chooseCountry: "اختر بلدًا",
  noMatchingCountry: "لا يوجد بلد مطابق",
  workersNeeded: "عدد العمال المطلوبين",
  withinDays: "خلال (أيام)",
  searching: "جارٍ البحث...",
  search: "ابحث في القوى العاملة المتاحة",
  notInPlan: "يتطلب البحث في القوى العاملة المتاحة باقة مدفوعة لأصحاب العمل.",
  rateLimited: "عمليات بحث كثيرة جدًا. انتظر دقيقة وحاول مرة أخرى.",
  noPartner: (days: number) =>
    `لا يستطيع أي شريك توفير ذلك خلال ${plural("ar", days, {
      zero: `${formatCount(days, "ar")} يوم`,
      one: "يوم واحد",
      two: "يومين",
      few: `${formatCount(days, "ar")} أيام`,
      many: `${formatCount(days, "ar")} يومًا`,
      other: `${formatCount(days, "ar")} يوم`,
    })}`,
  tryLonger: "جرّب إطارًا زمنيًا أطول أو عددًا أقل من العمال.",
  canSupply: (count: number) => `عدد الشركاء القادرين على توفير ذلك: ${count}`,
  canSupplyMore: (count: number) => `عدد الشركاء القادرين على توفير ذلك: ${count}، والمزيد عند الطلب`,
  listLabel: "الشركاء الذين لديهم قوى عاملة متاحة",
  showMore: "عرض مزيد من الشركاء",
  supplierLine: (now: string, supply: string) => `متاح الآن: ${now}، وخلال الإطار الزمني: ${supply}`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: ${available} متاح، ${monthly} شهريًا، اعتبارًا من ${date}.`,
  listingNow: (country: string, available: string, monthly: string) => `${country}: ${available} متاح، ${monthly} شهريًا، متاحون الآن.`,
  errors: {
    occupation: "اختر مهنة من القائمة.",
    destination: "اختر بلد الوجهة من القائمة.",
    workers: "أدخل عدد عمال من 1 إلى 100,000.",
    withinDays: "أدخل عدد أيام من 1 إلى 365.",
  },
} satisfies Translation<typeof en>;

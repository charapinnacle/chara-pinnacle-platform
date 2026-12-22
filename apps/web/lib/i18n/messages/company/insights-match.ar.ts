import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match";

export default {
  intro:
    "أخبرنا بما تحتاج إليه وشاهد العمال وشركات الشركاء على المنصة الذين يناسبون احتياجك، ولماذا. تعتمد المطابقة على البيانات المنظمة للملفات والإعلانات وفق قواعد موثقة، وهي نفسها لكل شركة.",
  runGone: "لم تعد هذه المطابقة متاحة. تُحفظ المطابقات لمدة 90 يومًا؛ شغّلها مرة أخرى أدناه.",
  unavailableForOrg: "CHARA Match غير متاح لهذه المؤسسة.",
  kindLabels: { worker: "العمال", recruitment_partner: "شركاء الاستقدام", staffing_partner: "شركاء توريد العمالة" },
  noMatches: {
    worker: "لا يوجد عمال مطابقون",
    recruitment_partner: "لا يوجد شركاء استقدام مطابقون",
    staffing_partner: "لا يوجد شركاء توريد عمالة مطابقون",
  },
  disclaimer: "تستند التطابقات إلى بيانات الملفات التي أدخلها العمال والشركات. وهي ليست ضمانًا للتوفر ولا لنجاح التوظيف.",
  whyThisMatch: "سبب المطابقة",
  score: (score: number) => `درجة المطابقة ${formatCount(score, "ar")} من 100`,
  matches: "التطابقات",
  workersLater: "يمكن عرض ملفات العمال وراء هذا العدد عندما يصبح البحث عن العمال متاحًا على المنصة.",
  unavailable: "هذه التطابقات غير متاحة لهذه المؤسسة.",
  tryAnother: "جرّب مهنة أو وجهة أو نوع استقدام آخر.",
  showMore: "عرض المزيد من التطابقات",
  backToFirst: "العودة إلى الصفحة الأولى",
  networkTitle: "شبكة القوى العاملة المحتملة",
  noWorkforce: "لم يُدرج هؤلاء الشركاء أي قوى عاملة لتاريخ البدء بعد",
  workforceListed: (range: string) => `عمال أدرجهم هؤلاء الشركاء على أنهم متاحون: ${range}`,
  sourceCountries: (names: string) => `دول المصدر المتاحة: ${names}`,
  noSourceCountries: "لم تُدرج أي دول مصدر بعد",
  viewMatches: "عرض التطابقات",
  fewerMatchingWorkers: (threshold: number) => `العمال المطابقون: أقل من ${formatCount(threshold, "ar")}`,
  matchingWorkers: (count: number) => `العمال المطابقون: ${formatCount(count, "ar")}`,
  recruitmentPartners: (count: number) => `شركاء الاستقدام: ${formatCount(count, "ar")}`,
  staffingPartners: (count: number) => `شركاء توريد العمالة: ${formatCount(count, "ar")}`,
  points: (points: number) =>
    plural("ar", points, {
      zero: `${formatCount(points, "ar")} نقطة`,
      one: "نقطة واحدة",
      two: "نقطتان",
      few: `${formatCount(points, "ar")} نقاط`,
      many: `${formatCount(points, "ar")} نقطة`,
      other: `${formatCount(points, "ar")} نقطة`,
    }),
  reasons: {
    worksAs: (occupation: string) => `المهنة: ${occupation}`,
    supplies: (occupation: string) => `المهنة المورَّدة: ${occupation}`,
    mayWorkIn: (countries: string) => `يحق له العمل في: ${countries}`,
    wantsToWorkIn: (countries: string) => `يرغب في العمل في: ${countries}`,
    serves: (countries: string) => `يخدم: ${countries}`,
    sourcesFrom: (countries: string) => `يستقدم العمال من: ${countries}`,
    worksIn: (industry: string) => `القطاع: ${industry}`,
    workforceByStart: (range: string) => `عمال مُدرجون على أنهم متاحون بحلول تاريخ البدء: ${range}`,
    availableNow: "متاح الآن",
    availableFrom: (date: string) => `متاح اعتبارًا من ${date}`,
  },
} satisfies Translation<typeof en>;

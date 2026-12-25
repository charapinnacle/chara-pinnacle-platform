import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-profile";

export default {
  title: "ملف القوى العاملة",
  description:
    "يصل إليك أصحاب العمل وطلبات العمالة من خلال الدول التي تعمل فيها وما تقدمه. بعد إدراج شركتك، يمكن للجميع رؤية ذلك في ملفك.",
  previewLink: "معاينة ملفك العام",
  boostLink: "روّج ملفك",
  sections: {
    whereYouServe: "أين تعمل",
    whatYouOffer: "ما تقدمه",
    licences: "التراخيص",
    recruitingCapacity: "القدرة على الاستقدام",
    availableWorkforce: "القوى العاملة المتاحة",
    standardTerms: "الشروط المعتادة",
    trackRecord: "سجل الإنجازات",
  },
  whereYouServeDescription: "من أين يأتي عمالك وأين توظّفهم.",
  offerRecruitDescription: "المهن التي تستقدم لها وطريقة عملك.",
  offerSupplyDescription: "المهن التي توفّر عمالًا لها وطريقة عملك.",
  licencesRecruitDescription: `الترخيص أو التسجيل الذي تحمله لكل دولة تستقدم لها. لا يراه إلا موظفو ${BRAND_NAME} إلى أن يتوفر التحقق.`,
  licencesSupplyDescription: `الترخيص أو التسجيل الذي تحمله لكل دولة توفّر فيها العمال. لا يراه إلا موظفو ${BRAND_NAME} إلى أن يتوفر التحقق.`,
  availabilityRecruitDescription: (days: number) =>
    `المرشحون الذين يمكنك تقديمهم واستقدامهم حسب المهنة وبلد المصدر. يرى المستخدمون المسجّلون كل إدراج تم تأكيده خلال آخر ${plural("ar", days, { zero: `${formatCount(days, "ar")} يوم`, one: "يوم", two: "يومين", few: `${formatCount(days, "ar")} أيام`, many: `${formatCount(days, "ar")} يومًا`, other: `${formatCount(days, "ar")} يوم` })}.`,
  availabilitySupplyDescription: (days: number) =>
    `العمال المسجّلون على رواتبك الذين يمكنك توفيرهم حسب المهنة وبلد المصدر. يرى المستخدمون المسجّلون كل إدراج تم تأكيده خلال آخر ${plural("ar", days, { zero: `${formatCount(days, "ar")} يوم`, one: "يوم", two: "يومين", few: `${formatCount(days, "ar")} أيام`, many: `${formatCount(days, "ar")} يومًا`, other: `${formatCount(days, "ar")} يوم` })}.`,
  termsDescription: "الرسوم التي تتقاضاها عادةً، وتظهر في ملفك العام. يحدد كل عرض على طلب عمالة رسومه الخاصة.",
  recordDescription: "ما أنجزته شركتك حتى الآن، ويظهر في ملفك العام كما ذكرته.",
  terms: {
    occupations: "المهن",
    industries: "القطاعات",
    languages: "اللغات",
    recruitmentType: "نوع الاستقدام",
    supplyType: "نوع التوريد",
    staffingTypes: "أنواع توريد العمالة",
    companySize: "حجم الشركة",
    yearFounded: "سنة التأسيس",
  },
  notGiven: "لم يُحدَّد بعد.",
  noTerms: "لم تُذكر شروط معتادة",
  noRecord: "لم يُذكر سجل إنجازات",
  hires: (count: number) => `التوظيفات عبر ${BRAND_NAME}: ${formatCount(count, "ar")}`,
  hiresNote: `(تحسبها ${BRAND_NAME} من العروض التي اختارها أصحاب العمل)`,
  previewTitle: "معاينة الملف",
  previewPublic: "معاينة - هذا ملفك العام. <link>افتح الصفحة العامة</link>",
  previewNotPublic: "معاينة - غير عام. سيرى أصحاب العمل والزوار هذا الملف بعد إدراج شركتك.",
  backToProfile: "العودة إلى ملف القوى العاملة",
} satisfies Translation<typeof en>;

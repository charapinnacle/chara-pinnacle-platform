import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-geographies";

export default {
  servedQuestion: {
    recruitment_company: "لأي دول تستقدم؟",
    staffing_company: "لأي دول توفّر العمال؟",
  },
  servedDescription: {
    recruitment_company: "الدول التي توظّف فيها العمال لدى أصحاب العمل.",
    staffing_company: "الدول التي توفّر فيها العمال لأصحاب العمل.",
  },
  servedRequired: {
    recruitment_company: "اختر دولة واحدة على الأقل تستقدم لها.",
    staffing_company: "اختر دولة واحدة على الأقل توفّر لها العمال.",
  },
  sourcesRequired: "اختر دولة واحدة على الأقل تستقطب منها العمال.",
  countriesFromList: "اختر الدول من القائمة.",
  failureTitle: "تعذّر حفظ دولك",
  countryPlaceholder: "اكتب اسم دولة",
  noMatchingCountry: "لا توجد دولة مطابقة",
  noCountries: "لم تُختر أي دولة بعد.",
  saved: "تم حفظ الدول",
  basedIn: "أين يقع مقرك؟",
  fromCompanyDetails: "من بيانات شركتك.",
  sourcesQuestion: "من أين تستقطب العمال؟",
  sourcesDescription: "الدول التي يأتي منها عمالك.",
  countriesStep: "الدول",
  overPlan: (used: number, limit: number, plan: string) =>
    `الدول المخدومة: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")} في باقتك «${plan}».`,
  overUnnamedPlan: (used: number, limit: number) => `الدول المخدومة: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")} في باقتك.`,
  notEnforced:
    "حدود الباقات غير مطبّقة بعد، لذا يمكنك حفظ هذه الدول. وعند تطبيقها، لن تتمكن من إضافة دولة حتى تصبح ضمن حدود باقتك. <link>قارن الباقات</link>",
  saving: "جارٍ الحفظ...",
  continue: "متابعة",
  save: "حفظ الدول",
  licencePrompt: (country: string) => `تشترط ${country} ترخيصًا لتقديم العروض على طلبات العمالة. هل تريد إضافة ترخيصك الآن؟`,
  addLicence: (country: string) => `إضافة ترخيص<sr> لدولة ${country}</sr>`,
  later: (country: string) => `لاحقًا<sr>، ترخيص ${country}</sr>`,
  releaseOff: "التسجيل لشركات الاستقدام وشركات توريد العمالة غير متاح حاليًا.",
  suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير دولها.",
} satisfies Translation<typeof en>;

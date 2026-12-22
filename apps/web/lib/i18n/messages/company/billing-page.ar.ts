import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-page";

export default {
  checkoutTitle: "أكّد باقتك",
  checkout: "الدفع",
  beforeYouContinue: "قبل المتابعة",
  cardOnProvider: `تُدخل بطاقتك في صفحة مزوّد الدفع لدينا. لا ترى ${BRAND_NAME} بيانات بطاقتك ولا تخزّنها أبدًا.`,
  changingPlanSoon: "سيتاح تغيير باقتك عبر الإنترنت بمجرد إعداد المدفوعات.",
  subscribingSoon: "يمكنك مقارنة الباقات أدناه. سيتاح الاشتراك عبر الإنترنت بمجرد إعداد المدفوعات.",
  contactToStart: "للبدء الآن، <link>تواصل معنا</link>.",
  identifier: {
    heading: "معرّف الشركة",
    fallbackKind: "المعرّف",
    recorded: (kind: string, identifier: string) => `${kind}: <id>${identifier}</id>.`,
    decides: "يحدد ما إذا كانت شركتك مؤهلة لفترة تجريبية مجانية. سُجّل مع بيانات شركتك.",
    locked: "لا يمكن تغييره بعد بدء دفعة للشركة.",
    correctOnProfile: "<link>صحّحه في ملف الشركة</link>.",
    recordedEditable: (kind: string, identifier: string) => `المسجّل: ${kind} <id>${identifier}</id>.`,
    explain: "يحدد معرّف شركتك ما إذا كانت مؤهلة لفترة تجريبية مجانية. سجّله هنا، أو أدخله عند اختيار باقة.",
  },
  summary: {
    heading: "الباقة الحالية",
    plan: "الباقة",
    status: "الحالة",
    noActivePlan: "لا توجد باقة نشطة",
    freePlan: "الباقة المجانية",
    noSubscription: "لا يوجد اشتراك",
    freePlanPartner: "الباقة المجانية. يبقى ملف شركتك كما هو ولا يُحذف أي شيء أدخلته.",
    freePlanEmployer: "الباقة المجانية مع إمكانية الاطلاع فقط على المتقدمين السابقين.",
  },
  choices: {
    heading: "اختر باقة",
    firstPaymentAtOnce: "الدفعة الأولى فورًا",
    firstPaymentOn: (date: string) => `الدفعة الأولى في ${date}`,
    freeMonthRan: (date: string) => `انتهى شهرك الأول المجاني في ${date}، ولم يُخصم أي مبلغ. اختر باقة للمتابعة.`,
    freeMonthUntil: (date: string) => `شهرك الأول مجاني حتى ${date}، ولم يُخصم أي مبلغ. اختر باقة للاستمرار بعد ذلك.`,
    noSubscription: "ليس لديك اشتراك نشط، ولم يُخصم أي مبلغ.",
    chooseThisPlan: "اختر هذه الباقة",
    startTrial: (days: number) =>
      `ابدأ فترة تجريبية مجانية لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
    subscribe: "اشترك",
    noFreeTrial: "بدون فترة تجريبية مجانية",
    chooseNamed: (plan: string) => `اختر الباقة ${plan}`,
    startTrialOf: (days: number, plan: string) =>
      `ابدأ فترة تجريبية مجانية لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} في ${plan}`,
    subscribeTo: (plan: string) => `اشترك في ${plan}`,
  },
  actions: {
    heading: "الباقة والبيانات الضريبية والفواتير",
    provider: `تديرها في صفحة مزوّد الدفع لدينا. لا ترى ${BRAND_NAME} بيانات بطاقتك ولا تخزّنها أبدًا.`,
    changeTaxDetails: "تغيير البيانات الضريبية",
    viewInvoices: "عرض الفواتير",
  },
  usage: {
    heading: "الاستخدام",
    notIncluded: "غير مشمول في باقتك",
    limitReached: "تم بلوغ الحد",
    overLimit: "تم تجاوز الحد",
    upgrade: "ترقية الباقة",
    upgradeNamed: (name: string) => `ترقية الباقة (${name})`,
    overLimitNotEnforced: "هذا أكثر مما تتضمنه باقتك. لا يُحظر أي شيء في الوقت الحالي.",
    overLimitKept: {
      active_jobs: "تبقى الوظائف الحالية مفتوحة. لا يمكن فتح المزيد حتى ينخفض الاستخدام إلى ما دون الحد.",
      members: "يبقى الأعضاء الحاليون. لا يمكن دعوة المزيد حتى ينخفض الاستخدام إلى ما دون الحد.",
      markets: "تبقى الدول التي تخدمها في ملفك. لا يمكن إضافة المزيد حتى ينخفض الاستخدام إلى ما دون الحد.",
      listed_occupations: "تبقى المهن المدرجة في ملفك. لا يمكن إضافة المزيد حتى ينخفض الاستخدام إلى ما دون الحد.",
      workforce_listings: "تبقى إعلاناتك. لا يمكن إضافة المزيد حتى ينخفض الاستخدام إلى ما دون الحد.",
      active_requirements: "تبقى طلبات الاحتياج المفتوحة مفتوحة. لا يمكن نشر المزيد أو إعادة فتحها حتى ينخفض الاستخدام إلى ما دون الحد.",
    },
  },
  pastDue: {
    paymentFailedOn: (date: string) => `فشل الدفع في <time>${date}</time>.`,
    graceEnded: "انتهت فترة السماح. حدّث وسيلة الدفع الآن.",
    updateBefore: (date: string) => `حدّث وسيلة الدفع قبل <time>${date}</time> للاحتفاظ بباقتك.`,
    updatePaymentMethod: "تحديث وسيلة الدفع",
  },
} satisfies Translation<typeof en>;

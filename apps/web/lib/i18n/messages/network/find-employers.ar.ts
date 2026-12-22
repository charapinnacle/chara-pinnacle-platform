import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers";

export default {
  title: "ابحث عن أصحاب عمل",
  intro:
    "أصحاب العمل الذين لديهم صفحة شركة عامة، وطلبات العمالة المفتوحة التي يمكنك تلبيتها، مرتبة من الأحدث نشاطًا. إذا اختار صاحب العمل عدم ذكر اسمه، يُدرج طلب العمالة الخاص به منفردًا باسم «شركة لم يُذكر اسمها».",
  howOrdered: "كيف تُرتَّب النتائج",
  someFiltersIgnored: "تم تجاهل بعض عوامل التصفية",
  jobOrdersOf: (name: string) => `طلبات العمالة لدى ${name}`,
  whyOnlyTitle: (title: string) => `لماذا يُعرض عنوان ${title} فقط`,
  openJobOrder: "فتح طلب العمالة",
  refusals: {
    not_listed: "البحث عن أصحاب العمل متاح للشركات المدرجة في أدلة الشركاء. شركتك غير مدرجة بعد.",
    profile_hidden: "أخفى فريقنا ملف شركتك، لذا فإن البحث عن أصحاب العمل غير متاح لشركتك.",
    organization_suspended: "شركتك معلّقة، لذا فإن البحث عن أصحاب العمل غير متاح لها.",
    plan_required: "البحث عن أصحاب العمل جزء من باقات الشركاء المدفوعة. اختر باقة للبحث عن أصحاب العمل وطلبات العمالة الخاصة بهم.",
  },
  choosePlan: "اختر باقة",
  seeReview: "اطّلع على مراجعة شركتك",
  seeDecision: "اطّلع على القرار",
  askOwner: "اطلب من مالك شركتك أو أحد مسؤوليها اختيار باقة.",
  tooManySearches: "عمليات بحث كثيرة جدًا. انتظر دقيقة ثم حاول مرة أخرى.",
  advancedRequired: "عوامل تصفية المهنة والحجم متاحة في باقة Professional.",
  searchWithoutThem: "ابحث بدونها",
  noMatchTitle: "لا يوجد أصحاب عمل أو طلبات عمالة تطابق عوامل التصفية",
  noneTitle: "لا يوجد بعد أصحاب عمل أو طلبات عمالة تناسب ملفك",
  noMatchDescription: "جرّب عوامل تصفية أقل أو وجهة أخرى.",
  noneDescription: "يظهر أصحاب العمل هنا عندما ينشرون صفحة شركة أو طلب عمالة للدول التي تخدمها.",
  clearFilters: "مسح عوامل التصفية",
  editWhereYouServe: "تعديل «أين تعمل»",
  results: "أصحاب العمل وطلبات العمالة",
  showMore: "عرض المزيد من النتائج",
  backToFirstPage: "العودة إلى الصفحة الأولى",
  savedSearches: "عمليات البحث المحفوظة",
  noSavedSearches: "لا توجد عمليات بحث محفوظة بعد. اختر عوامل التصفية واضغط «حفظ البحث».",
  resultsShown: (count: number) => `عدد النتائج المعروضة: ${formatCount(count, "ar")}`,
  resultsShownMore: (count: number) => `عدد النتائج المعروضة: ${formatCount(count, "ar")}، والمزيد في الصفحة التالية`,
  vacancies: (count: number) => `الوظائف العامة: ${formatCount(count, "ar")}`,
  jobOrders: (count: number) => `طلبات العمالة المفتوحة لك: ${formatCount(count, "ar")}`,
  jobOrdersNewest: (count: number, shown: number) =>
    `طلبات العمالة المفتوحة لك: ${formatCount(count, "ar")}، ويُعرض أحدث ${formatCount(shown, "ar")} منها`,
  atLeastWorkers: (count: number) => `عدد العمال: ${formatCount(count, "ar")} على الأقل`,
  actions: {
    releaseOff: "البحث عن أصحاب العمل غير متاح حاليًا.",
    chooseFilter: "اختر عامل تصفية واحدًا على الأقل لحفظ البحث.",
    notInPlan: "عمليات البحث المحفوظة متاحة في باقتي Professional وEnterprise.",
    invalid: "اختر عوامل التصفية من القوائم لحفظ البحث.",
    alreadyDeleted: "حُذف هذا البحث المحفوظ بالفعل.",
  },
} satisfies Translation<typeof en>;

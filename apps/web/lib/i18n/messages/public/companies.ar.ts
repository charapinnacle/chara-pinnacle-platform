import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./companies";

export default {
  find: {
    title: "ابحث عن شركات",
    lead: "تجد شركات الاستقدام وشركات توريد العمالة المشتركة في باقة شركاء مدفوعة أصحاب العمل الذين يحتاجون إلى عمال: أصحاب عمل لديهم صفحة شركة عامة وطلبات عمالة مفتوحة، حسب بلد الوجهة والقطاع والمهنة وعدد العمال.",
    findEmployers: "ابحث عن أصحاب عمل",
    findEmployersFor: (name: string) => `ابحث عن أصحاب عمل لـ <name>${name}</name>`,
    partnersOnly: "البحث عن أصحاب العمل مخصص لشركات الاستقدام وشركات توريد العمالة المدرجة في أدلة الشركاء.",
    signInOrRegister: "سجّل الدخول بحساب شركة الاستقدام أو شركة توريد العمالة الخاصة بك للعثور على أصحاب عمل، أو سجّل شركتك.",
    signUpAsPartner: "أنشئ حسابًا كشركة استقدام أو شركة توريد عمالة",
    whatTheSearchShows: "ما يعرضه البحث",
    searchShows:
      "أصحاب العمل الذين ينشرون صفحة شركة مع وظائفهم الشاغرة العامة، وطلبات العمالة المفتوحة التي تناسب البلدان التي تخدمها الشركة والمهن التي تدرجها. تتوفر فلاتر الوجهة والقطاع في كل باقة شركاء مدفوعة، أما المهنة وعدد العمال وعمليات البحث المحفوظة ففي باقتي Professional وEnterprise.",
    ordering: "تُرتَّب النتائج حسب آخر نشاط لكل صاحب عمل، الأحدث أولًا. لا يدفع أي صاحب عمل ليظهر في مرتبة أعلى.",
    notNamedHeading: "أصحاب عمل غير مسمَّين",
    notNamed: (label: string) =>
      `يمكن لصاحب العمل نشر طلب عمالة دون ذكر اسمه. عندها يُدرج طلب العمالة وحده باسم «${label}» مع القطاع والوجهة، ولا يظهر أبدًا بجانب صفحة شركة صاحب العمل.`,
    contactOnlyByResponse: "تتواصل الشركات مع أصحاب العمل فقط بتقديم عرض على طلب عمالة، ولا تتواصل أبدًا عبر البريد الإلكتروني أو الهاتف من البحث.",
  },
  page: {
    editPage: "تعديل الصفحة",
    reportCompany: "الإبلاغ عن الشركة",
    notAvailableTitle: "الصفحة غير متاحة",
    notAvailable: "صفحة الشركة هذه غير متاحة",
    basedInLabel: "المقر",
    basedIn: (country: string) => `مقرها في ${country}`,
    industry: "القطاع",
    website: "الموقع الإلكتروني",
    aboutTheCompany: "عن الشركة",
    openVacancies: "الوظائف الشاغرة",
    noOpenVacancies: "لا توجد وظائف شاغرة حاليًا",
    checkBackSoon: "عُد قريبًا.",
    newestVacancies: (shown: number, total: number) => `أحدث الوظائف الشاغرة: ${formatCount(shown, "ar")} من أصل ${formatCount(total, "ar")}.`,
    place: (city: string, country: string) => `${city}، ${country}`,
    posted: (date: string) => `نُشرت في <date>${date}</date>`,
    jobOrders: "طلبات العمالة",
    jobOrdersForPartner: "احتياجات من القوى العاملة نشرتها هذه الشركة لشركات الاستقدام وشركات توريد العمالة. افتح أحدها لترى إن كان بإمكان شركتك تقديم عرض.",
    jobOrdersForVisitor: "احتياجات من القوى العاملة نشرتها هذه الشركة لشركات الاستقدام وشركات توريد العمالة، التي ترى التفاصيل بعد تسجيل الدخول.",
    newestJobOrders: (shown: number, total: number) => `أحدث طلبات العمالة: ${formatCount(shown, "ar")} من أصل ${formatCount(total, "ar")}.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "ar")}</count> ${plural("ar", count, { zero: "عامل", one: "عامل", two: "عاملان", few: "عمال", many: "عاملًا", other: "عامل" })} · نُشر في <date>${date}</date>`,
  },
} satisfies Translation<typeof en>;

import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./pricing-page";

const B = BRAND_NAME;

export default {
  title: `اختر كيف تريد أن تنمو على ${B}`,
  workers: "العمال",
  alwaysFree: "مجاني دائمًا",
  workersNeverPay: "لا يدفع العمال أبدًا مقابل إنشاء ملف أو البحث عن وظائف أو التقديم.",
  workerFeatures: ["ملف العامل", "CHARA Passport", "البحث عن وظائف", "التقديم", "حفظ الوظائف", "إدارة الطلبات"],
  createWorkerProfile: "أنشئ ملف عامل",
  companies: "الشركات",
  types: {
    employer: { tab: "أصحاب العمل", list: "باقات أصحاب العمل" },
    recruitment_company: { tab: "شركات الاستقدام", list: "باقات شركات الاستقدام" },
    staffing_company: { tab: "شركات توريد العمالة", list: "باقات شركات توريد العمالة" },
  },
  tabsLabel: "الباقات حسب نوع الشركة",
  unavailableTitle: "الأسعار غير متاحة حاليًا",
  unavailableText: "تواصل معنا لمعرفة الباقات والأسعار الحالية.",
  startHiring: "ابدأ التوظيف",
  createCompanyAccount: "أنشئ حساب شركة",
  contactUs: "تواصل معنا",
  goodToKnow: "معلومات مفيدة",
  freeVacancies: (count: number) =>
    `ينشر كل صاحب عمل ${plural("ar", count, {
      zero: `أول ${count} وظيفة له`,
      one: "أول وظيفة له",
      two: "أول وظيفتين له",
      few: `أول ${count} وظائف له`,
      many: `أول ${count} وظيفة له`,
      other: `أول ${count} وظيفة له`,
    })} مجانًا. ويتطلب نشر المزيد باقة مدفوعة.`,
  pricesExcludeVat: "جميع الأسعار لا تشمل ضريبة القيمة المضافة.",
  paidPlanNotVerified: "الباقة المدفوعة لا تجعل المؤسسة موثّقة ولا ترفع وظائفها في نتائج البحث.",
  partnerPlans:
    "الباقة المدفوعة لا تجعل شركة الاستقدام أو شركة توريد العمالة موثّقة ولا ترفعها في أدلة الشركاء. ولباقات الشركات فترة تجريبية مجانية واحدة لكل كيان قانوني، أيًّا كان نوع الشركة.",
  subscriptionTerms: (document: string) => `شروط الاشتراك موضّحة في <link>${document}</link>.`,
} satisfies Translation<typeof en>;

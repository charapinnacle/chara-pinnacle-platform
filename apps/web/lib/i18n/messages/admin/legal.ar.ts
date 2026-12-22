import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  title: "المستندات القانونية",
  filter: "تصفية المستندات القانونية",
  documents: "المستندات",
  applyFilter: "تطبيق التصفية",
  groups: { all: "جميع المستندات", partner: "شبكة الشركاء" },
  currentTitle: "الإصدارات الحالية",
  currentDescription: "الإصدار 0 مسودة مؤقتة إلى أن يُنشر أول نص معتمد.",
  caption: "الإصدارات الحالية من المستندات القانونية",
  columns: ["المستند", "العنوان", "الإصدار", "الحالة", "تاريخ النشر", "على الإصدار الحالي", "إصدار جديد"],
  draft: "مسودة",
  approved: "معتمد",
  published: "منشور",
  notInSignUp: "ليس في قائمة تسجيل",
  publish: (slug: string) => `نشر<sr> إصدار جديد من ${slug}</sr>`,
  publishTitle: "نشر إصدار جديد",
  publishDescription:
    "يصبح الإصدار الجديد علنيًا فورًا. يتلقى كل من قبل المستند بريدًا إلكترونيًا، ويجب كذلك قبول الإصدار الجديد من العقد مرة أخرى عند تسجيل الدخول التالي، أما سياسة الخصوصية فيُكتفى بالإشعار بها.",
  audiences: {
    worker: "العمال",
    company: "أصحاب العمل",
    recruitment_company: "شركات الاستقدام",
    staffing_company: "شركات توريد العمالة",
    "org:recruitment_company": "مؤسسات شركات الاستقدام",
    "org:staffing_company": "مؤسسات شركات توريد العمالة",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "ar")} من ${formatCount(total, "ar")}`,
  exportAll: "تصدير جميع الإصدارات",
  exportFailed: "فشل التصدير",
  exported: "تم تنزيل ملف التصدير",
  form: {
    failure: "لم يُنشر المستند",
    publishedVersion: (version: number) => `نُشر الإصدار ${version}`,
    document: (slug: string) => `المستند ${slug}`,
    slug: "اسم المستند",
    slugHint: "أحرف لاتينية صغيرة وأرقام وشرطات، مثل privacy-policy. يبدأ الاسم الجديد من الإصدار 1.",
    title: "العنوان",
    body: "نص المستند",
    changeSummary: "ملخص التغيير",
    changeSummaryHint:
      "مطلوب، من 10 إلى 1000 حرف. يُرسل بالبريد الإلكتروني إلى كل من قبل المستند. يجب قبول العقود مرة أخرى عند تسجيل الدخول التالي، أما سياسة الخصوصية فيُكتفى بالإشعار بها.",
    isDraft:
      "هذا النص مسودة: لم يعتمده المستشار القانوني بعد. تعرض الصفحة شريط مسودة. تصبح المسودة الإصدار الحالي فورًا وتطلب من كل من قبل المستند قبوله مرة أخرى، لذا لا تنشر المسودات إلا لمستندات لم يقبلها أحد بعد.",
    submit: "نشر إصدار جديد",
  },
  overview: {
    manage: "إدارة المستندات القانونية",
    version: (version: number) => `الإصدار ${version}`,
  },
} satisfies Translation<typeof en>;

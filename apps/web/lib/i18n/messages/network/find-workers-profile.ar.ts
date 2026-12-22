import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-profile";

export default {
  title: "ملف العامل",
  refusals: {
    plan: "الملفات الكاملة للعمال جزء من الباقات المدفوعة التي تشمل البحث عن عمال.",
    rate_limited: "فُتحت ملفات كثيرة جدًا في وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.",
    direct_hiring_blocked: "التوظيف المباشر من بلد هذا العامل إلى بلدك غير مسموح، لذا لا يُعرض الملف الكامل.",
    direct_hiring_partner_required: "التوظيف من بلد هذا العامل إلى بلدك يتطلب شريك استقدام مرخّصًا، لذا لا يُعرض الملف الكامل.",
  },
  cannotOpen: "لا يمكن فتح هذا الملف.",
  seePlans: "عرض الباقات",
  availableNow: "متاح الآن",
  availableFrom: (date: string) => `متاح ابتداءً من ${date}`,
  notAvailable: "غير متاح",
  notice:
    "اختار هذا العامل عرض ملفه الكامل للشركات. يظهر فتحك للملف وأي تنزيل في سجل الوصول الخاص بالعامل. استخدم هذه البيانات لأغراض التوظيف فقط.",
  overview: "نظرة عامة",
  employmentHistory: "السجل الوظيفي",
  education: "التعليم",
  training: "التدريب والمؤهلات",
  workAuthorisation: "تصريح العمل",
  documents: "المستندات",
  occupation: "المهنة",
  experience: "الخبرة",
  availability: "التوفر",
  wantsToWorkIn: "يرغب في العمل في",
  skills: "المهارات",
  languages: "اللغات",
  years: (years: number) =>
    plural("ar", years, { zero: `${years} سنة`, one: "سنة واحدة", two: "سنتان", few: `${years} سنوات`, many: `${years} سنة`, other: `${years} سنة` }),
  until: (date: string) => `حتى ${date}`,
  noDocuments: "لم يرفع هذا العامل سيرة ذاتية أو شهادة بعد.",
  cv: "السيرة الذاتية",
  certificate: "شهادة",
  document: {
    unavailable: "لم يعد هذا المستند متاحًا.",
    notScanned: "لا يزال هذا الملف قيد الفحص ولا يمكن فتحه بعد.",
  },
} satisfies Translation<typeof en>;

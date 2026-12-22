import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-tracking";

export default {
  title: "الدعوات",
  requirementsCrumb: "طلبات الاحتياج من العمالة",
  intro: (title: string) =>
    `شركات الاستقدام وشركات توريد العمالة المدعوة إلى «${title}»، الأحدث أولًا. يرى كل شريك مدعو طلب الاحتياج واسم شركتك، ويقبل الدعوة أو يرفضها.`,
  introNotOpen: "يمكن دعوة الشركاء ما دام طلب الاحتياج مفتوحًا.",
  noneInvited: "لم تتم دعوة أي شريك بعد",
  noneInvitedDescription: "ادعُ شركات الاستقدام وشركات توريد العمالة من الدليل أو من ملف شريك أو من الاقتراحات لطلب الاحتياج هذا.",
  findPartners: "البحث عن شركاء",
  suggestedPartners: "الشركاء المقترحون",
  invitedPartners: "الشركاء المدعوون",
  dates: {
    invited: (date: string) => `تاريخ الدعوة: <time>${date}</time>`,
    seen: (date: string) => `تاريخ المشاهدة: <time>${date}</time>`,
    answered: (date: string) => `تاريخ الرد: <time>${date}</time>`,
    responded: (date: string) => `تاريخ تقديم العرض: <time>${date}</time>`,
    withdrawn: (date: string) => `تاريخ السحب: <time>${date}</time>`,
    expired: (date: string) => `تاريخ الانتهاء: <time>${date}</time>`,
  },
  seeResponse: "الاطلاع على العرض",
  seeResponseOf: (name: string) => `الاطلاع على عرض ${name}`,
  reason: (reason: string) => `السبب: ${reason}`,
  noReason: "لم يُذكر سبب.",
  sources: {
    suggestions: "تمت الدعوة من الاقتراحات",
    directory: "تمت الدعوة من الدليل",
    profile: "تمت الدعوة من ملف الشريك",
    saved: "تمت الدعوة من شركائك المحفوظين",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. المعايير المستوفاة حينها: ${criteria}.`,
  criteriaSeparator: "؛ ",
  criteria: {
    industry: "يعمل في قطاعك",
    recruitment_type: "يقدم نوع الاستقدام الذي تحتاجه",
    capacity: "تغطي الأعداد المدرجة حاليًا عدد العمال الذي تحتاجه لكل مهنة",
    available_before_start: "يتوفر عدد كافٍ من العمال لكل مهنة بحلول تاريخ البدء لديك",
  },
  follow: "تابع كل شريك دعوته: هل شاهد الدعوة أو قبلها أو رفضها.",
  seeInvitations: "عرض الدعوات",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `الدعوات المستخدمة في باقة ${plan} لديك: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")}.`,
  usedOnYourPlan: (used: number, limit: number) => `الدعوات المستخدمة في باقتك: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")}.`,
  makeRoom: "سحب دعوة قبل تقديم عرض عليها يُفسح المجال.",
} satisfies Translation<typeof en>;

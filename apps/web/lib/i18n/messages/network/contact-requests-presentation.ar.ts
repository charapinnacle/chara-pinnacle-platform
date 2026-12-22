import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-presentation";

export default {
  sentStatus: { pending: "بانتظار العامل", accepted: "مقبول", declined: "مرفوض", expired: "لا يوجد رد", withdrawn: "مسحوب" },
  receivedStatus: { pending: "بانتظار ردك", accepted: "مقبول", declined: "مرفوض", expired: "منتهي الصلاحية", withdrawn: "سحبته الشركة" },
  receivedNextSteps: {
    pending: "اقبل لمشاركة اسمك الأول واسم عائلتك مع هذه الشركة وبدء محادثة، أو ارفض.",
    accepted: "شاركت اسمك مع هذه الشركة. تابع في المحادثة.",
    declined: "رفضت الطلب. لا يمكن لهذه الشركة التواصل معك مرة أخرى لمدة 90 يومًا.",
    expired: "لم ترد خلال 30 يومًا، لذا أُغلق الطلب. لم تتم مشاركة أي شيء.",
    withdrawn: "سحبت الشركة هذا الطلب. لم تتم مشاركة أي شيء.",
  },
  sentNextSteps: {
    pending: "يقرر العامل ما إذا كان سيشارك اسمه معك. يمكنك سحب الطلب ما دام بانتظار الرد.",
    accepted: "شارك العامل اسمه معك. تابع في المحادثة.",
    declined: (again: string) => `رفض العامل الطلب. ${again}`,
    expired: (days: number, again: string) =>
      `لم يرد العامل خلال ${plural("ar", days, { zero: `${formatCount(days, "ar")} يوم`, one: "يوم واحد", two: "يومين", few: `${formatCount(days, "ar")} أيام`, many: `${formatCount(days, "ar")} يومًا`, other: `${formatCount(days, "ar")} يوم` })}. ${again}`,
    withdrawn: (again: string) => `سحبت هذا الطلب. ${again}`,
  },
  askAgainFrom: (date: string) => `يمكن لمؤسستك إرسال طلب جديد إلى هذا العامل ابتداءً من ${date}.`,
  askAgainNow: "يمكنك إرسال طلب جديد من البحث عن عمال.",
  withdrawConfirm: (again: string) => `لن يتمكن العامل من الرد عليه بعد الآن. لا يمكن التراجع عن ذلك. ${again}`,
  refusals: {
    declinedRecently: "رفض هذا العامل طلبًا من مؤسستك خلال آخر 90 يومًا.",
    alreadyAccepted: "قبل هذا العامل بالفعل طلبًا من مؤسستك. تابع في «الرسائل».",
    sentRecently: "أرسلت مؤسستك بالفعل طلبًا إلى هذا العامل خلال آخر 30 يومًا.",
    perDay: "استنفدت مؤسستك طلبات التواصل المتاحة لها اليوم. حاول مرة أخرى غدًا.",
    tooManyChanges: "تغييرات كثيرة جدًا في وقت قصير. حاول مرة أخرى لاحقًا.",
    directHiringBlocked: "التوظيف المباشر من دولة هذا العامل إلى دولة الوجهة غير مسموح، لذا لا يمكن إرسال طلب.",
    licensedPartnerRequired: "يتطلب التوظيف من دولة هذا العامل إلى دولة الوجهة شريك استقدام مرخّصًا، لذا لا يمكن لمؤسستك التواصل مع العامل مباشرة.",
    notVisible: "لم يعد هذا العامل ظاهرًا في البحث عن عمال.",
    jobNotOpen: "لم تعد الوظيفة مفتوحة. اختر وظيفة أخرى أو أرسل الطلب دون وظيفة.",
    notInPlan: "البحث عن عمال جزء من الباقات المدفوعة.",
    findWorkersOff: "البحث عن عمال غير متاح حاليًا.",
    noLongerWaitingForYou: "لم يعد هذا الطلب بانتظار ردك.",
    notAvailable: "هذا الطلب غير متاح.",
    noLongerWaitingForWorker: "لم يعد هذا الطلب بانتظار العامل.",
  },
} satisfies Translation<typeof en>;

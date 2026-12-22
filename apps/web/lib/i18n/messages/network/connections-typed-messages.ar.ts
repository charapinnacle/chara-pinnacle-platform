import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-typed-messages";

export default {
  kinds: {
    inquiry: "استفسار",
    request_workforce: "طلب قوى عاملة",
    invite_to_job: "دعوة للتقديم",
    submit_candidate: "ترشيح",
  },
  chips: {
    notAppliedYet: "لم يُقدَّم بعد",
    waiting: "بانتظار الرد",
    answered: "تم الرد",
    declined: "مرفوض",
    applied: "تم التقديم",
    responded: "تم تقديم عرض",
    accepted: "مقبول",
  },
  declineLabels: {
    inquiry: "رفض الاستفسار",
    request_workforce: "رفض طلب القوى العاملة",
    invite_to_job: "رفض الدعوة للتقديم",
    submit_candidate: "رفض الترشيح",
  },
  declineConsequences: {
    inquiry: "سترى الشركة التي أرسلت الاستفسار أنه «مرفوض» دون ذكر سبب. لا يمكن التراجع عن ذلك.",
    request_workforce: "سيرى صاحب العمل أنه «مرفوض» دون ذكر سبب، وستُرفض أيضًا دعوتك إلى طلب الاحتياج الخاص به. لا يمكن التراجع عن ذلك.",
    invite_to_job: "سترى الشركة أنه «مرفوض» دون ذكر سبب. لا يمكن التراجع عن ذلك.",
    submit_candidate: "سيرى الشريك أنه «مرفوض» دون ذكر سبب. لا يمكن التراجع عن ذلك.",
  },
  noLongerOpen: "لم تعد هذه الوظيفة تقبل طلبات التوظيف",
  thisVacancy: "هذه الوظيفة",
  applyTo: (vacancy: string) => `قدّم على <vacancy>${vacancy}</vacancy>`,
  from: (date: string) => `ابتداءً من ${date}`,
  confirmTitle: (label: string) => `${label}؟`,
  cancel: "إلغاء",
  decline: "رفض",
  declined: "تم الرفض",
  declineFailure: "لم يُحفظ الرد",
} satisfies Translation<typeof en>;

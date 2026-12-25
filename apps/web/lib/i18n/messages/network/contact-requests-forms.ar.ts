import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-forms";

export default {
  cancel: "إلغاء",
  answer: {
    accept: "قبول",
    acceptLabel: (organization: string) => `قبول طلب التواصل من ${organization}`,
    decline: "رفض",
    declineLabel: (organization: string) => `رفض طلب التواصل من ${organization}`,
    declineTitle: (organization: string) => `رفض الطلب من ${organization}؟`,
    declineBody: (organization: string) =>
      `سترى ${organization} أنك رفضت الطلب دون ذكر سبب، ولن تتمكن من التواصل معك مرة أخرى لمدة 90 يومًا. لن تتم مشاركة أي شيء عنك.`,
    declineRequest: "رفض الطلب",
    notAccepted: "لم يُقبل الطلب",
    notDeclined: "لم يُرفض الطلب",
    accepted: (organization: string) => `قبلت الطلب من ${organization}`,
    declined: "تم رفض الطلب",
  },
  send: {
    button: "إرسال طلب تواصل",
    buttonLabel: (card: string) => `إرسال طلب تواصل: ${card}`,
    title: "إرسال طلب تواصل",
    failure: "لم يُرسل طلب التواصل",
    sentTitle: "تم إرسال طلب التواصل",
    sentFull: "يقرر العامل ما إذا كان سيقبل.",
    sentCard: "يقرر العامل ما إذا كان سيشارك اسمه معك.",
    introFull: "يرى العامل اسم مؤسستك ورسالتك. إذا قبل، تُفتح محادثة معه.",
    introCard: "يرى العامل اسم مؤسستك ورسالتك. لا تتم مشاركة اسمه معك إلا إذا قبل، ولا تتم مشاركة المستندات إلا إذا قدّم لاحقًا أو شاركها.",
    message: "رسالة إلى العامل",
    vacancy: "دعوة للتقديم على وظيفة (اختياري)",
    noVacancy: "دون وظيفة",
    submit: "إرسال الطلب",
  },
  withdraw: {
    button: "سحب الطلب",
    buttonLabel: (card: string) => `سحب طلب التواصل: ${card}`,
    title: "سحب طلب التواصل؟",
    failure: "لم يُسحب الطلب",
    withdrawn: "تم سحب طلب التواصل",
  },
  validation: {
    messageRequired: "اكتب رسالة قصيرة إلى العامل.",
    messageTooLong: (max: number) =>
      `يجب ألا تزيد الرسالة على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
    noControlCharacters: "أزل الرموز الخاصة.",
  },
  loadErrors: {
    worker: "تعذّر تحميل طلبات التواصل الخاصة بك",
    organization: "تعذّر تحميل طلبات التواصل",
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { en } from "./invitation-refusals";

export default {
  releaseOff: "لا يمكن تغيير الدعوات في الوقت الحالي.",
  suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير دعواتها.",
  notAllowed: "غير مسموح لك بتغيير دعوات هذه الشركة.",
  notFound: "تعذّر العثور على هذه الدعوة أو طلب الاحتياج. أعد تحميل الصفحة.",
  notOpen: "لا يمكن دعوة الشركاء إلا إلى طلب احتياج مفتوح. أعد تحميل الصفحة.",
  unavailable: "لم يعد من الممكن دعوة أحد الشركاء الذين اخترتهم، لذا لم تُرسل أي دعوة. أعد تحميل الصفحة واختر مرة أخرى.",
  tooMany: "اختر من 1 إلى 25 شريكًا مختلفًا.",
  dailyCap: "أرسلت شركتك الحد الأقصى المسموح به من دعوات الشركاء خلال 24 ساعة، لذا لم تُرسل أي دعوة. حاول مرة أخرى غدًا.",
  tooManyChanges: "أُجريت تغييرات كثيرة جدًا اليوم. حاول مرة أخرى غدًا.",
  reason: "اكتب 500 حرف كحد أقصى، دون رموز خاصة.",
  limitReached: "بلغت باقتك الحد الأقصى للدعوات إلى طلب الاحتياج هذا.",
  cannotWithdraw: (status: string) => `لم يعد من الممكن سحب هذه الدعوة. الحالة: ${status}. أعد تحميل الصفحة.`,
  cannotAnswer: (status: string) => `لم يعد من الممكن الرد على هذه الدعوة. الحالة: ${status}. أعد تحميل الصفحة.`,
  statusInSentence: { employer: invitationStatusMessages("ar").employer, partner: invitationStatusMessages("ar").partner },
} satisfies Translation<typeof en>;

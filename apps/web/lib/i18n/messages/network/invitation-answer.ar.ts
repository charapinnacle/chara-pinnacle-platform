import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-answer";

export default {
  yourAnswer: "ردك",
  seesAnswer: (employer: string) => `يرى ${employer} ما إذا كانت شركتك تقبل الدعوة أو ترفضها. لا يمكن تغيير الرد.`,
  accept: "قبول",
  decline: "رفض",
  acceptTitle: "قبول هذه الدعوة؟",
  declineTitle: "رفض هذه الدعوة؟",
  notAccepted: "لم تُقبل الدعوة",
  acceptFinal: (employer: string) =>
    `هذا قرار نهائي: سيرى ${employer} أن شركتك قبلت الدعوة، ولن يعود بالإمكان رفضها. بعد ذلك تكتب عرضك لطلب الاحتياج.`,
  cancel: "إلغاء",
  accepting: "جارٍ القبول",
  acceptInvitation: "قبول الدعوة",
  accepted: "قبلت الدعوة",
  notDeclined: "لم تُرفض الدعوة",
  declined: "رفضت الدعوة",
  declineFinal: "هذا قرار نهائي: لن تتمكن شركتك بعد ذلك من تقديم عرض لطلب الاحتياج هذا عبر الدعوة.",
  reasonLabel: "السبب (اختياري)",
  reasonDescription: (employer: string, count: string) => `يقرأ ${employer} السبب. ${count}.`,
  declineInvitation: "رفض الدعوة",
  errors: {
    atMost: (max: number) => `اكتب ${max} حرف كحد أقصى.`,
    specialCharacters: "احذف الرموز الخاصة من السبب.",
  },
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-request-form";

export default {
  notSent: "لم يتم إرسال الطلب",
  sent: "تم إرسال الطلب",
  alreadyWaiting: "كان هناك طلب إلى هذا العنوان بانتظار رد المرشح بالفعل.",
  emailLabel: "البريد الإلكتروني للمرشح",
  emailHelp: (max: number) =>
    `يتلقى المرشح الطلب على هذا العنوان ويرد عليه في حساب العامل الخاص به. حتى ${formatCount(max, "ar")} حرف.`,
  noteLabel: "ملاحظة للمرشح (اختياري)",
  noteHelp: (counter: string) => `يقرأ المرشح الملاحظة، ويقرؤها صاحب العمل أيضًا بعد موافقة المرشح. ${counter}.`,
  sending: "جارٍ الإرسال",
  send: "إرسال الطلب",
} satisfies Translation<typeof en>;

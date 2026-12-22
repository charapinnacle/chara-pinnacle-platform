import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-withdraw";

export default {
  notWithdrawn: "لم تُسحب الدعوة",
  withdraw: "سحب",
  withdrawOf: (name: string) => `سحب دعوة ${name}`,
  title: (name: string) => `سحب دعوة ${name}؟`,
  body: (name: string) =>
    `سيُبلَّغ ${name} بأن الدعوة سُحبت ولن يتمكن من الرد عليها. لا يمكن التراجع عن ذلك، ولا يمكن دعوة الشريك إلى طلب الاحتياج هذا مرة أخرى. لا تُحتسب الدعوة المسحوبة ضمن حدود باقتك.`,
  cancel: "إلغاء",
  withdrawn: (name: string) => `سُحبت دعوة ${name}`,
  withdrawInvitation: "سحب الدعوة",
} satisfies Translation<typeof en>;

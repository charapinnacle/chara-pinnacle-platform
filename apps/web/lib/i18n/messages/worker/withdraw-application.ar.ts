import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./withdraw-application";

export default {
  button: "سحب الطلب",
  dialogTitle: "هل تريد سحب هذا الطلب؟",
  summary: (job: string, employer: string) => `طلبك لوظيفة ${job} لدى ${employer}.`,
  consequence: "يفقد صاحب العمل الوصول إلى مستنداتك فورًا. يمكنك التقديم مرة أخرى ما دامت الوظيفة مفتوحة.",
  cancel: "إلغاء",
  withdraw: "سحب",
  withdrawing: "جارٍ السحب",
  withdrawn: "تم سحب الطلب",
  notWithdrawn: "لم يتم سحب الطلب",
} satisfies Translation<typeof en>;

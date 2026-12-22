import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./appeal-decision";

export default {
  words: {
    uphold: { open: "تأييد القرار", title: "تأييد القرار", confirm: "تأييد القرار", done: "تم تأييد القرار" },
    restore: { open: "إلغاء القرار", title: "إلغاء القرار", confirm: "إلغاء القرار", done: "تم إلغاء القرار" },
  },
  nothingChanges: "لا يتغير شيء؛ يبقى القرار ساريًا.",
  statementOfReasons: "بيان الأسباب",
  reasonHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى مقدّم التظلم مع النتيجة.`,
  failure: "لم يُحفظ القرار بشأن التظلم",
} satisfies Translation<typeof en>;

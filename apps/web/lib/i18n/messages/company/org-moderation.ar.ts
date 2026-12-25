import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-moderation";

export default {
  hiddenBadge: "مخفي بقرار من الإشراف",
  hiddenOn: (date: string) => `أخفاه المشرفون لدينا في ${date}.`,
  hidden: "أخفاه المشرفون لدينا.",
  statementOfReasons: "بيان الأسباب",
  seeDecisions: "عرض قرارات الإشراف والطعون فيها",
  profileHiddenTitle: "ملف الشريك الخاص بك غير معروض لأحد",
  profileHiddenEffect: "لا يظهر في أدلة الشركاء ولا يستطيع أصحاب العمل فتحه. لا يزال بإمكان فريقك تعديله.",
  itemHidden: { response: "هذا العرض مخفي", requirement: "طلب الاحتياج هذا مخفي" },
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-vacancies";

export default {
  button: "إنشاء وظائف للتقديم المباشر",
  failure: "لم تُنشأ الوظائف",
  created: (count: number) => `تم إنشاء مسودات وظائف عددها ${formatCount(count, "ar")}. راجع كل واحدة منها وانشرها.`,
  askTitle: "إنشاء مزيد من الوظائف؟",
  more: (linked: number, occupations: number) =>
    `لطلب الاحتياج هذا وظائف مرتبطة عددها ${formatCount(linked, "ar")}. ستُضاف مسودات وظائف عددها ${formatCount(occupations, "ar")}، واحدة لكل مهنة.`,
  cancel: "إلغاء",
  create: "إنشاء الوظائف",
} satisfies Translation<typeof en>;

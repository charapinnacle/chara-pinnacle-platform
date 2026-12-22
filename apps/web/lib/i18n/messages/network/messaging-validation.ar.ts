import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-validation";

export default {
  required: "اكتب رسالة.",
  tooLong: (max: number) => `لا يمكن أن يتجاوز طول الرسالة ${formatCount(max, "ar")} من الأحرف.`,
  noControlCharacters: "احذف الأحرف الخاصة.",
} satisfies Translation<typeof en>;

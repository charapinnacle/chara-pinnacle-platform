import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./agency-work";

export default {
  heading: "قبل أن تستعين بشركة توريد عمالة هنا",
  source: "المصدر",
  sourceFor: (title: string) => ` حول ${title} (يفتح في علامة تبويب جديدة)`,
  checked: (date: string) => `، رُوجع في ${date}`,
  disclaimer: "معلومات عامة وليست استشارة قانونية. راجع الجهة المختصة أو محاميًا قبل أن تقرر.",
} satisfies Translation<typeof en>;

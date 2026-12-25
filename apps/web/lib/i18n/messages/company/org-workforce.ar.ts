import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-workforce";

export default {
  optional: "اختياري",
  sectionsLabel: "أقسام ملف القوى العاملة",
  statusSr: { done: "، مكتمل", todo: "، يحتاج إلى انتباهك", optional: "، اختياري" },
  couldNotConfirm: "تعذّر تأكيد الإعلان",
  confirmed: (name: string) => `تم تأكيد الإعلان: ${name}`,
  confirm: "تأكيد",
} satisfies Translation<typeof en>;

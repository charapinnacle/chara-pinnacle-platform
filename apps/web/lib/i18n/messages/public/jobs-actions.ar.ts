import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  applyNow: "قدّم الآن",
  saveJob: "حفظ الوظيفة",
  saved: "محفوظة",
  savedToast: "تم حفظ الوظيفة",
  removedToast: "تمت إزالة الوظيفة من قائمة المحفوظات",
  notChanged: "لم تتغير وظائفك المحفوظة",
} satisfies Translation<typeof en>;

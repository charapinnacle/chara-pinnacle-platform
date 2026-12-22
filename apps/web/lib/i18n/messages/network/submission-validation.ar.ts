import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-validation";

export default {
  chooseStage: "اختر مرحلة.",
  reasonAtLeast: (min: number) =>
    `أدخل سببًا لا يقل عن ${min} ${plural("ar", min, { one: "حرف", two: "حرف", few: "أحرف", many: "حرفًا", other: "حرف" })}`,
  enterNote: "أدخل ملاحظة.",
  noteAtMost: (max: number) =>
    `يجب ألا تزيد الملاحظة على ${formatCount(max, "ar")} ${plural("ar", max, { one: "حرف", two: "حرف", few: "أحرف", many: "حرفًا", other: "حرف" })}`,
} satisfies Translation<typeof en>;

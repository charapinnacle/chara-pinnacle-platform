import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings-forms";

export default {
  displayName: {
    notSaved: "لم يتم حفظ اسمك",
    saved: "تم حفظ الاسم",
    label: "اسمك",
    saving: "جارٍ الحفظ...",
    save: "حفظ",
    tooLong: "استخدم 100 حرف أو أقل.",
  },
  emailKinds: {
    notSaved: "لم يتم حفظ خيارات البريد الإلكتروني",
    saved: "تم حفظ خيارات البريد الإلكتروني",
    legend: "أرسل إليّ رسائل بريد إلكتروني بشأن",
    save: "حفظ خيارات البريد الإلكتروني",
  },
} satisfies Translation<typeof en>;

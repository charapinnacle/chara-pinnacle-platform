import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-actions";

export default {
  notFound: "تعذّر العثور على هذا المتقدم.",
  notes: {
    readOnly: "ليس لدى مؤسستك باقة مدفوعة نشطة، لذا لا يمكن إضافة ملاحظات.",
    suspended: "مؤسستك معلّقة، لذا لا يمكن إضافة ملاحظات.",
    invalid: "تعذّر حفظ الملاحظة. تحقق منها وحاول مرة أخرى.",
    rateLimited: "أُجريت تغييرات كثيرة جدًا اليوم. حاول مرة أخرى غدًا.",
  },
  documents: {
    unavailable: "لم يعد هذا المستند متاحًا.",
    notScanned: "لا يزال هذا الملف قيد الفحص ولا يمكن فتحه بعد.",
  },
  stages: {
    alreadyMoved: "تم نقل هذا المتقدم بالفعل. أعد تحميل الصفحة لرؤية المرحلة الحالية",
    suspended: "مؤسستك معلّقة، لذا لا يمكن تغيير المراحل.",
    readOnly: "ليس لدى مؤسستك باقة مدفوعة نشطة، لذا لا يمكن تغيير المراحل.",
    noShortlisting: "باقتك لا تشمل القائمة المختصرة.",
    noteTooLong: "الملاحظة طويلة جدًا.",
    notAllowedFrom: (stage: string) => `غير مسموح من مرحلة «${stage}»`,
    notAllowedFromCurrent: "غير مسموح من مرحلته الحالية",
  },
  export: {
    notFound: "غير موجود",
    notInPlan: "باقتك لا تشمل التصدير بصيغة CSV.",
    tooManyRows: "عدد المتقدمين كبير جدًا لتصديرهم دفعة واحدة. صفِّ النتائج حسب المرحلة.",
  },
  csvHeader: ["المرشح", "المرحلة", "تاريخ التقديم", "اكتمال الملف (%)", "المستندات"],
} satisfies Translation<typeof en>;

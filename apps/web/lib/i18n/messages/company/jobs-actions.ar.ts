import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  checkValue: "تحقق من هذه القيمة.",
  notAllowed: "غير مسموح لك بإنشاء وظائف لهذه الشركة أو تعديلها.",
  notFound: "تعذّر العثور على هذه الوظيفة.",
  filled: "الوظيفة المشغولة نهائية ولا يمكن تغييرها.",
  tooManyChanges: "أُجريت تغييرات كثيرة جدًا اليوم. حاول مرة أخرى غدًا.",
  salaryTerms: "اختر العملة وفترة الدفع عند إدخال الراتب.",
  changedElsewhere: "غيّر شخص آخر هذه الوظيفة، أعد تحميل الصفحة.",
  changedElsewhereNow: (status: string) => `غيّر شخص آخر هذه الوظيفة، أعد تحميل الصفحة. حالتها الآن: ${status}.`,
  limitReached: "بلغت الحد الأقصى للوظائف المفتوحة في باقتك. أوقف وظيفة مؤقتًا أو أغلقها لإفساح المجال.",
  allowanceUsed: "نُشرت جميع الوظائف المجانية في باقتك. قم بترقية باقتك لنشر المزيد.",
  statusNotAllowed: "غير مسموح لك بتغيير حالة هذه الوظيفة.",
} satisfies Translation<typeof en>;

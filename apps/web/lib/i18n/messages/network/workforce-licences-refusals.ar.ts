import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-licences-refusals";

export default {
  releaseOff: "لا يمكن تغيير التراخيص في الوقت الحالي.",
  suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير تراخيصها.",
  gone: "لم يعد هذا الترخيص موجودًا.",
  dateOutOfRange: "اختر تاريخ اليوم أو تاريخًا لاحقًا ضمن النطاق المسموح به.",
  numberFormatThisCountry: "لا يطابق هذا الصيغة المعتادة لأرقام التراخيص في هذا البلد",
  duplicateNumber: "لقد أضفت هذا الرقم لهذا البلد بالفعل.",
  invalidFile: "اختر ملف PDF أو JPG أو PNG بحجم لا يتجاوز 15 ميغابايت.",
  notScanned: "لا يمكن تنزيل هذا الملف قبل فحصه.",
  rateLimited: "فُتحت ملفات كثيرة جدًا في وقت قصير. انتظر دقيقة وحاول مرة أخرى.",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-refusals";

export default {
  skillsNotSaved: "تم حفظ الإعلان، لكن لم تُحفظ مهاراته. عدّل الإعلان لإضافتها مرة أخرى.",
  releaseOff: "لا يمكن تغيير التوفر في الوقت الحالي.",
  suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير توفرها.",
  gone: "لم يعد هذا الإعلان موجودًا.",
  alreadyListed: "لقد أدرجت هذه المهنة من هذا البلد بالفعل.",
  dateOutOfRange: "اختر تاريخًا ضمن النطاق المسموح به.",
  searchUnavailable: "لا يمكن البحث في القوى العاملة المتاحة في الوقت الحالي.",
} satisfies Translation<typeof en>;

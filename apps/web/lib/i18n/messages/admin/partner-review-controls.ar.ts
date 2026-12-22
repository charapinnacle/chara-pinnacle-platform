import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review-controls";

export default {
  checklist: "قائمة المراجعة",
  staffChecks: {
    legalEntity: "الكيان القانوني مطابق للسجل العام",
    website: "الموقع الإلكتروني يخص الشركة",
    licences: "تمت مراجعة التراخيص",
  },
  checklistRequired: "حدّد جميع بنود القائمة قبل الموافقة.",
  decisions: {
    approve: {
      open: "الموافقة والإدراج",
      title: "إدراج الشريك",
      confirm: "إدراج الشريك",
      audience: "يُحفظ في سجل المراجعة. تُبلَّغ الشركة بإدراجها دون ذكر هذا السبب.",
    },
    request_info: {
      open: "طلب معلومات",
      title: "طلب معلومات",
      confirm: "إرسال الطلب",
      audience: "تقرأ الشركة هذه الرسالة مع الخطوة التي تُعاد فتحها.",
    },
    decline: {
      open: "رفض",
      title: "رفض الشريك",
      confirm: "رفض الشريك",
      audience: "تقرأ الشركة بيان الأسباب هذا. الرفض نهائي.",
    },
  },
  notSaved: "لم يُحفظ القرار",
  stepToReopen: "الخطوة المراد إعادة فتحها",
  chooseAStep: "اختر خطوة",
  messageToCompany: "رسالة إلى الشركة",
  reasonRequired: (max: number) => `مطلوب، من 10 إلى ${max} حرف.`,
  couldNotOpenFile: "تعذّر فتح الملف",
  fileOpening: "جارٍ فتح الملف",
  openEvidence: "فتح الإثبات",
  openEvidenceFor: (country: string) => `فتح إثبات ${country}`,
} satisfies Translation<typeof en>;

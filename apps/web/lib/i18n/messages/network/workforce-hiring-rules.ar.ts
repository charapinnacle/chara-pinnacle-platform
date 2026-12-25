import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-hiring-rules";

export default {
  errors: {
    chooseCountry: "اختر دولة",
    enterNotice: "أدخل الإشعار.",
    noticeTooShort: (min: number) => `اكتب إشعارًا من ${min} حرفًا على الأقل`,
    noticeTooLong: (max: number) => `يمكن أن يتضمن الإشعار ${formatCount(max, "ar")} حرف كحد أقصى`,
    noticeOneParagraph: "اكتب الإشعار في فقرة واحدة دون فواصل أسطر.",
    enterReference: "أدخل مرجع الرأي القانوني.",
    referenceTooLong: (max: number) => `يمكن أن يتضمن المرجع ${max} حرف كحد أقصى`,
    referenceOneLine: "أدخل المرجع في سطر واحد.",
    chooseRule: "اختر قاعدة.",
    otherDestination: "اختر وجهة غير بلد المصدر، أو جميع الوجهات.",
    reasonRange: "اذكر سببًا من 10 إلى 500 حرف.",
    noticeRange: (min: number, max: number) => `اكتب إشعارًا من ${min} إلى ${formatCount(max, "ar")} حرف`,
    referenceRange: (max: number) => `أدخل مرجعًا من 1 إلى ${max} حرف`,
    alreadyDeleted: "تم حذف هذه القاعدة بالفعل.",
  },
  unchanged: "لم يتغير شيء. لتسجيل مراجعة، حدّث مرجع الرأي القانوني.",
} satisfies Translation<typeof en>;

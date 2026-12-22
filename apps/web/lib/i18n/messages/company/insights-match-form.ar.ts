import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match-form";

export default {
  ariaLabel: "ما تحتاج إليه",
  failureTitle: "تعذّر العثور على تطابقات",
  destination: "دولة الوجهة",
  chooseCountry: "اختر دولة",
  industry: "القطاع",
  chooseIndustry: "اختر قطاعًا",
  occupation: "المهنة",
  searchOccupation: "ابحث عن مهنة",
  noOccupation: "لا توجد مهنة مطابقة",
  workers: "عدد العمال",
  start: "تاريخ البدء",
  recruitment: "نوع الاستقدام",
  chooseRecruitment: "اختر نوع الاستقدام",
  submit: "ابحث عن تطابقات",
  submitting: "جارٍ البحث عن تطابقات...",
  notInPlan: "CHARA Match جزء من كل باقة مدفوعة لأصحاب العمل.",
  upgrade: "رقِّ باقتك",
  askOwner: "اطلب من مالك مؤسستك أو أحد مسؤوليها اختيار باقة.",
  tooManySearches: "عمليات بحث كثيرة جدًا. يُرجى الانتظار دقيقة ثم المحاولة مرة أخرى.",
  errors: {
    selectCountry: "اختر دولة من القائمة.",
    selectIndustry: "اختر قطاعًا من القائمة.",
    selectOccupation: "اختر مهنة من القائمة.",
    enterWorkers: "أدخل عدد العمال.",
    workersRange: (max: number) => `أدخل عددًا صحيحًا من 1 إلى ${formatCount(max, "ar")}.`,
    enterStart: "أدخل تاريخ البدء.",
    validDate: "اختر تاريخًا صالحًا.",
    startInPast: "لا يمكن أن يكون تاريخ البدء في الماضي.",
    startTooLate: "اختر تاريخ بدء خلال السنوات الثلاث القادمة.",
    selectRecruitment: "اختر نوع الاستقدام.",
    checkValue: "تحقق من هذه القيمة وحاول مرة أخرى.",
  },
} satisfies Translation<typeof en>;

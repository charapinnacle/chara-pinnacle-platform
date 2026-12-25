import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-decisions";

export default {
  verbs: { shortlisted: "إضافة إلى القائمة المختصرة", selected: "اختيار", declined: "رفض" },
  verbWithPartner: {
    shortlisted: (partner: string) => `إضافة ${partner} إلى القائمة المختصرة`,
    selected: (partner: string) => `اختيار ${partner}`,
    declined: (partner: string) => `رفض ${partner}`,
  },
  titles: {
    shortlisted: (partner: string) => `هل تريد إضافة ${partner} إلى القائمة المختصرة؟`,
    selected: (partner: string) => `هل تريد اختيار ${partner}؟`,
    declined: (partner: string) => `هل تريد رفض عرض ${partner}؟`,
  },
  done: { shortlisted: "أُضيف العرض إلى القائمة المختصرة", selected: "تم اختيار الشريك", declined: "رُفض العرض" },
  confirm: {
    shortlisted: (partner: string) =>
      `سيتم إبلاغ ${partner} بأنك أضفته إلى القائمة المختصرة، وسيرى اسم شركتك. يمكنك اختياره أو رفضه لاحقًا.`,
    selected: (partner: string) =>
      `سيتم إبلاغ ${partner} بأنك اخترته، وسيتمكن بعد ذلك من ترشيح مرشحين لطلب الاحتياج هذا. الاختيار نهائي.`,
    declined: (partner: string) => `سيتم إبلاغ ${partner} بأنك رفضت عرضه. الرفض نهائي.`,
  },
  notAPartyAgreement: `${BRAND_NAME} ليست طرفًا في اتفاقك مع هذا الشريك ولا في أي دفعة معه.`,
  allowSubmissions: "السماح بالترشيحات",
  closeSubmissions: "إغلاق الترشيحات",
  allowSubmissionsFrom: (partner: string) => `السماح بالترشيحات من ${partner}`,
  closeSubmissionsFor: (partner: string) => `إغلاق الترشيحات أمام ${partner}`,
  submissionsAllowed: "تم السماح بالترشيحات",
  submissionsClosed: "تم إغلاق الترشيحات",
  submissionsNotChanged: "لم تتغير حالة الترشيحات",
  decisionNotSaved: "لم يُحفظ القرار",
  noteLabel: "ملاحظة إلى الشريك",
  noteDescription: (count: string) => `اختيارية. سيرى الشريك هذه الملاحظة، ولن يراها أحد غيره. ${count}.`,
  cancel: "إلغاء",
  withdraw: "سحب العرض",
  withdrawTitle: "هل تريد سحب هذا العرض؟",
  withdrawText:
    "سيرى صاحب العمل أنك سحبته. هذا الإجراء نهائي: يظل العرض محسوبًا ضمن عروض هذا الشهر، ولن تتمكن شركتك من تقديم عرض على طلب العمالة هذا مرة أخرى.",
  reasonLabel: "السبب (اختياري)",
  reasonDescription: (count: string) => `سيقرأ صاحب العمل السبب. ${count}.`,
  notWithdrawn: "لم يُسحب العرض",
  withdrawn: "تم سحب العرض",
  toleranceHeading: "عدد العمال الذي يمكن للشركاء عرضه",
  toleranceText: (maximum: number) =>
    `يمكن للشركاء الآن عرض ما يصل إلى ${plural("ar", maximum, {
      zero: `${formatCount(maximum, "ar")} عامل`,
      one: "عامل واحد",
      two: "عاملين",
      few: `${formatCount(maximum, "ar")} عمال`,
      many: `${formatCount(maximum, "ar")} عاملًا`,
      other: `${formatCount(maximum, "ar")} عامل`,
    })}. اسمح بنسبة مئوية قليلة فوق حاجتك إذا كان الشريك قد يعرض عمالًا إضافيين لتعويض من ينسحبون.`,
  toleranceLabel: "النسبة المئوية فوق عدد العمال المطلوب",
  toleranceDescription: "عدد صحيح من 0 إلى 100.",
  saveTolerance: "حفظ النسبة المسموح بها",
  toleranceNotSaved: "لم تُحفظ النسبة المسموح بها",
  toleranceSaved: "تم حفظ النسبة المسموح بها",
  nothingChanged: "لم يتغير شيء",
  eligibilityNotChecked: "تعذّر التحقق مما إذا كان بإمكان شركتك تقديم عرض",
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review";

export default {
  infoSteps: {
    company: "بيانات الشركة",
    where_you_serve: "أين تقدّم خدماتك وما الذي تعرضه",
    commitments: "التزام تحمّل صاحب العمل للرسوم",
    licences: "التراخيص",
  },
  reviewUsuallyTakes: (days: number) =>
    `تستغرق المراجعة عادةً ${plural("ar", days, { zero: `${days} يوم عمل`, one: "يوم عمل واحدًا", two: "يومَي عمل", few: `${days} أيام عمل`, many: `${days} يوم عمل`, other: `${days} يوم عمل` })}.`,
  reviewChecks: ["اسم شركتك ورقم تسجيلها", "موقعك الإلكتروني", "التراخيص التي تصرّح بها"],
  resubmitLabel: "حدّثتُ ما طلبه فريقنا، أو تحققتُ من أنه لا يلزم تغيير شيء.",
  resubmitRequired: "أكّد أنك حدّثت ما طلبه فريقنا، أو أنه لا يلزم تغيير شيء.",
  chooseStep: "اختر الخطوة التي تريد إعادة فتحها.",
  registrationClosed: "التسجيل لشركات الاستقدام وشركات توريد العمالة غير متاح حاليًا.",
  organizationSuspended: "هذه المؤسسة معلّقة، لذا لا يمكن إرسالها للمراجعة.",
  missingFields: {
    legal_entity_identifier: "أضف رقم السجل التجاري لشركتك أو رقم ضريبة القيمة المضافة أو معرّفًا آخر، ثم أعد الإرسال.",
    sources_from: "اختر دولة واحدة على الأقل تستقدم منها العمال، ثم أعد الإرسال.",
    serves_market: "اختر دولة واحدة على الأقل تخدمها، ثم أعد الإرسال.",
    occupations: "اختر مهنة واحدة على الأقل تستقدم لها العمال أو توفّرهم فيها، ثم أعد الإرسال.",
    recruitment_type: "اختر نوع الاستقدام، ثم أعد الإرسال.",
    staffing_types: "اختر نوعًا واحدًا على الأقل من توريد العمالة، ثم أعد الإرسال.",
    employer_pays_commitment: "يجب أن يقبل المالك الإصدار الحالي من التزام تحمّل صاحب العمل للرسوم، ثم أعد الإرسال.",
    agency_licence: "أضف ترخيصًا ساريًا لنشاط الاستقدام أو توريد العمالة، ثم أعد الإرسال.",
    workforce_listing: "أدرج مجموعة واحدة على الأقل من العمال الذين يمكنك توفيرهم، ثم أعد الإرسال.",
  },
} satisfies Translation<typeof en>;

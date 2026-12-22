import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-labels";

export default {
  partnerStatus: { submitted: "مُرسل", updated: "مُعدّل", withdrawn: "مسحوب", shortlisted: "في القائمة المختصرة", selected: "مُختار", declined: "مرفوض" },
  employerStatus: { submitted: "مُستلم", updated: "مُستلم", withdrawn: "مسحوب", shortlisted: "في القائمة المختصرة", selected: "مُختار", declined: "مرفوض" },
  updatedBadge: "مُحدّث",
  feeModels: {
    fee_per_hire: "رسوم لكل تعيين",
    percent_first_year_salary: "نسبة من راتب السنة الأولى",
    hourly_rate: "أجر بالساعة",
    monthly_rate: "أجر شهري",
    on_request: "عند الطلب",
  },
  feeModelDescriptions: {
    fee_per_hire: "مبلغ ثابت عن كل عامل يتم تعيينه.",
    percent_first_year_salary: "نسبة من راتب كل عامل في السنة الأولى.",
    hourly_rate: "مبلغ عن كل ساعة عمل، لتوريد العمالة.",
    monthly_rate: "مبلغ عن كل شهر عمل، لتوريد العمالة.",
    on_request: "تتفق على الرسوم مع صاحب العمل لاحقًا.",
  },
  percentOfSalary: (percent: string) => `${percent} من راتب السنة الأولى`,
  perHour: (money: string) => `${money} للساعة`,
  perMonth: (money: string) => `${money} للشهر`,
  perHire: (money: string) => `${money} لكل تعيين`,
  feeInclusions: {
    trade_test: "اختبار مهني",
    medical_check: "فحص طبي",
    visa_and_permit_fees: "رسوم التأشيرة والتصاريح",
    flights: "تذاكر الطيران",
    first_month_accommodation: "سكن الشهر الأول",
    pre_departure_training: "تدريب ما قبل السفر",
    insurance: "التأمين",
  },
  listSeparator: "، ",
  notAParty: `${BRAND_NAME} ليست طرفًا في أي اتفاق أو دفعة بينك وبين صاحب العمل.`,
  notAPartyEmployer: `${BRAND_NAME} ليست طرفًا في أي اتفاق أو دفعة بينك وبين الشريك.`,
  shown: (count: number) => `العروض المعروضة: ${formatCount(count, "ar")}`,
  shownMore: (count: number) => `العروض المعروضة: ${formatCount(count, "ar")}، والمزيد في الصفحة التالية`,
  fields: {
    capacity: "العمال المعروضون",
    available_from: "متاحون من",
    timeline_note: "الجدول الزمني",
    experience_note: "الخبرة ذات الصلة",
    fee_model: "نموذج الرسوم",
    fee_amount: "قيمة الرسوم",
    fee_currency: "عملة الرسوم",
    notes: "ملاحظات",
  },
  fee: "الرسوم",
  notGiven: "غير محدد",
  notStated: "غير مذكور",
  terms: {
    feeIncludes: "تشمل الرسوم",
    guarantee: "الضمان",
    noGuarantee: "بدون ضمان",
    freeReplacement: (days: number) =>
      `استبدال مجاني خلال ${plural("ar", days, {
        zero: `${formatCount(days, "ar")} يوم`,
        one: "يوم واحد",
        two: "يومين",
        few: `${formatCount(days, "ar")} أيام`,
        many: `${formatCount(days, "ar")} يومًا`,
        other: `${formatCount(days, "ar")} يوم`,
      })}`,
    assignment: "مدة التكليف",
    weeks: (weeks: number) =>
      plural("ar", weeks, {
        zero: `${formatCount(weeks, "ar")} أسبوع`,
        one: "أسبوع واحد",
        two: "أسبوعان",
        few: `${formatCount(weeks, "ar")} أسابيع`,
        many: `${formatCount(weeks, "ar")} أسبوعًا`,
        other: `${formatCount(weeks, "ar")} أسبوع`,
      }),
    leadTime: "مدة التجهيز",
    weeksToArrival: (weeks: number) =>
      `${plural("ar", weeks, {
        zero: `${formatCount(weeks, "ar")} أسبوع`,
        one: "أسبوع واحد",
        two: "أسبوعان",
        few: `${formatCount(weeks, "ar")} أسابيع`,
        many: `${formatCount(weeks, "ar")} أسبوعًا`,
        other: `${formatCount(weeks, "ar")} أسبوع`,
      })} من الاختيار حتى الوصول`,
    language: "اللغة",
    languageAtLeast: (language: string, level: string) => `${language}، بمستوى ${level} على الأقل`,
    experienceAtLeast: "الخبرة، على الأقل",
    certificates: "الشهادات والاختبارات",
  },
  documentsLimitOne: "يمكنك إرفاق مستند واحد",
  documentsLimit: (spelled: string, count: number) =>
    plural("ar", count, {
      zero: `يمكنك إرفاق ما يصل إلى ${spelled} مستند`,
      one: `يمكنك إرفاق ما يصل إلى ${spelled} مستند`,
      two: "يمكنك إرفاق مستندين كحد أقصى",
      few: `يمكنك إرفاق ما يصل إلى ${spelled} مستندات`,
      many: `يمكنك إرفاق ما يصل إلى ${spelled} مستندًا`,
      other: `يمكنك إرفاق ما يصل إلى ${spelled} مستند`,
    }),
} satisfies Translation<typeof en>;

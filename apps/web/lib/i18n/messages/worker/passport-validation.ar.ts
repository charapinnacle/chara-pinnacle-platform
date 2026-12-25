import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-validation";

const arChars = (count: number) =>
  plural("ar", count, { zero: `${count} حرف`, one: "حرف واحد", two: "حرفين", few: `${count} أحرف`, many: `${count} حرفًا`, other: `${count} حرف` });

export default {
  firstName: {
    required: "أدخل اسمك الأول.",
    tooLong: (max: number) => `يجب ألا يزيد الاسم الأول على ${arChars(max)}.`,
    pattern: "يمكن أن يحتوي الاسم الأول على حروف ومسافات وشرطات وفواصل عليا ونقاط فقط.",
  },
  lastName: {
    required: "أدخل اسم العائلة.",
    tooLong: (max: number) => `يجب ألا يزيد اسم العائلة على ${arChars(max)}.`,
    pattern: "يمكن أن يحتوي اسم العائلة على حروف ومسافات وشرطات وفواصل عليا ونقاط فقط.",
  },
  headlineTooLong: (max: number) => `يجب ألا يزيد العنوان التعريفي على ${arChars(max)}.`,
  headlineOneLine: "يجب أن يكون العنوان التعريفي سطرًا واحدًا من النص العادي.",
  yearsExperience: (max: number) => `أدخل عددًا صحيحًا من 0 إلى ${max}.`,
  chooseCountry: "اختر بلدًا.",
  cityTooLong: (max: number) => `يجب ألا يزيد اسم المدينة على ${arChars(max)}.`,
  cityControl: "لا يمكن أن يحتوي اسم المدينة على أحرف تحكم.",
  chooseOccupation: "اختر مهنة من القائمة.",
  enterSkill: "أدخل مهارة.",
  skillTooLong: (max: number) => `يجب ألا تزيد المهارة على ${arChars(max)}.`,
  skillControl: "لا يمكن أن تحتوي المهارة على أحرف تحكم.",
  skillLimit: (max: number) =>
    `يمكنك إضافة ${plural("ar", max, { zero: `${max} مهارة`, one: "مهارة واحدة", two: "مهارتين", few: `${max} مهارات`, many: `${max} مهارة`, other: `${max} مهارة` })} كحد أقصى`,
  skillDuplicate: "لقد أضفت هذه المهارة بالفعل.",
  chooseLanguage: "اختر لغة.",
  chooseLevel: "اختر مستوى.",
  invalidDate: "اختر تاريخًا صالحًا.",
  chooseAvailability: "اختر مدى توفرك.",
  availableFromWindow: (months: number) =>
    `اختر تاريخًا من اليوم وحتى ${plural("ar", months, { zero: `${months} شهر`, one: "شهر واحد", two: "شهرين", few: `${months} أشهر`, many: `${months} شهرًا`, other: `${months} شهر` })} من الآن.`,
  expiryWindow: (years: number) =>
    `اختر تاريخ اليوم أو تاريخًا لاحقًا، حتى ${plural("ar", years, { zero: `${years} سنة`, one: "سنة واحدة", two: "سنتين", few: `${years} سنوات`, many: `${years} سنة`, other: `${years} سنة` })} من الآن.`,
  cefr: {
    A1: "A1 (مبتدئ)",
    A2: "A2 (أساسي)",
    B1: "B1 (متوسط)",
    B2: "B2 (فوق المتوسط)",
    C1: "C1 (متقدم)",
    C2: "C2 (متمكن)",
  },
  availability: { now: "متاح الآن", from_date: "اعتبارًا من تاريخ محدد", unavailable: "غير متاح" },
  month: "أدخل الشهر بالصيغة YYYY-MM، مثل 2019-03.",
  sensitiveDetails: "لا تُدخل أرقام الهوية أو تاريخ الميلاد أو الجنسية أو الديانة أو المعلومات الصحية أو غيرها من البيانات الحساسة.",
  fields: {
    course: "الدورة",
    provider: "الجهة المقدِّمة",
    institution: "المدرسة أو الكلية أو الجامعة",
    qualification: "المؤهل",
    fieldOfStudy: "مجال الدراسة",
    role: "المسمى الوظيفي",
    employerName: "اسم صاحب العمل",
  },
  enter: {
    course: "أدخل اسم الدورة.",
    institution: "أدخل اسم المدرسة أو الكلية أو الجامعة.",
    qualification: "أدخل المؤهل.",
    role: "أدخل المسمى الوظيفي.",
  },
  tooShort: (label: string, min: number) => `يجب ألا يقل حقل «${label}» عن ${arChars(min)}.`,
  tooLong: (label: string, max: number) => `يجب ألا يزيد حقل «${label}» على ${arChars(max)}.`,
  oneLine: (label: string) => `يجب أن يكون حقل «${label}» سطرًا واحدًا من النص العادي.`,
  trainingYear: (first: number, last: number) => `أدخل سنة من ${first} إلى ${last}.`,
  educationYear: (first: number, last: number) => `أدخل سنة من ${first} إلى ${last}، أو اترك الحقل فارغًا.`,
  endYearBeforeStart: "لا يمكن أن تكون سنة الانتهاء قبل سنة البدء.",
  startMonthFuture: "لا يمكن أن يكون شهر البدء في المستقبل.",
  endMonthBeforeStart: "لا يمكن أن يكون شهر الانتهاء قبل شهر البدء.",
  chooseIndustry: "اختر قطاعًا من القائمة.",
  chooseEmploymentType: "اختر نوع التوظيف.",
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-completeness";

export default {
  complete: "مكتمل",
  meter: "اكتمال CHARA Passport",
  next: "التالي:",
  profileComplete: "الملف مكتمل",
  nudgeLabel: "أكمل CHARA Passport الخاص بك",
  nudge: "يمنح CHARA Passport المكتمل أصحاب العمل معلومات أكثر يبنون عليها قراراتهم.",
  done: "مكتمل",
  notDone: "غير مكتمل",
  howCalculated: "كيف تُحسب هذه النسبة؟",
  explanation: "النتيجة هي مجموع نقاط العناصر التي أكملتها من أصل 100. لا يُحتسب أي شيء آخر.",
  points: (label: string, weight: number) =>
    `${label}: ${plural("ar", weight, { zero: `${weight} نقطة`, one: "نقطة واحدة", two: "نقطتان", few: `${weight} نقاط`, many: `${weight} نقطة`, other: `${weight} نقطة` })}`,
  items: {
    names: { label: "الاسم والبلد", rule: "اسمك الأول واسم العائلة والبلد" },
    occupation: { label: "المهنة", rule: "مهنة مختارة من قائمة ISCO-08" },
    skills: { label: "المهارات", rule: "3 مهارات على الأقل" },
    cv: { label: "السيرة الذاتية", rule: "سيرة ذاتية اجتازت فحص الملفات" },
    languages: { label: "اللغات", rule: "لغة واحدة على الأقل" },
    experience: { label: "سنوات الخبرة", rule: "أي عدد من السنوات، بما في ذلك 0" },
    availability: { label: "التوفر", rule: "أي اختيار، بما في ذلك غير متاح" },
    authorization: { label: "تصريح العمل", rule: "بلد واحد على الأقل لا يزال تصريح العمل فيه ساريًا" },
    headline: { label: "العنوان التعريفي", rule: "عنوان تعريفي غير فارغ" },
    training: { label: "التدريب", rule: "إدخال تدريب واحد على الأقل" },
    employmentHistory: { label: "السجل الوظيفي", rule: "إدخال واحد على الأقل في السجل الوظيفي" },
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-basics";

export default {
  firstName: "الاسم الأول",
  lastName: "اسم العائلة",
  headline: "العنوان التعريفي",
  headlineHint:
    "سطر واحد عن عملك، مثل: لحّام بخبرة 6 سنوات. لا تُدخل أرقام الهوية أو تاريخ الميلاد أو الديانة أو المعلومات الصحية أو غيرها من البيانات الحساسة.",
  currentCountry: "بلد الإقامة الحالي",
  city: "المدينة (اختياري)",
  cityHint: "لا يراها أصحاب العمل إلا في طلب التوظيف الذي ترسله إليهم.",
  typeCity: "اكتب اسم مدينة",
  noSuggestion: "لا توجد اقتراحات",
  save: "حفظ البيانات",
  failed: "تعذّر حفظ بياناتك",
  saved: "تم حفظ بياناتك",
  createFailed: "تعذّر إنشاء CHARA Passport الخاص بك",
  created: "تم إنشاء CHARA Passport الخاص بك",
  creating: "جارٍ إنشاء CHARA Passport الخاص بك...",
  create: "إنشاء CHARA Passport",
} satisfies Translation<typeof en>;

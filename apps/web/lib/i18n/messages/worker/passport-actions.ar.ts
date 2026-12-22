import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-actions";

export default {
  alreadyAdded: "هذا موجود بالفعل في CHARA Passport الخاص بك.",
  checkValues: "تحقق من القيم وحاول مرة أخرى.",
  dateRefused: "اختر تاريخ اليوم أو تاريخًا لاحقًا غير بعيد جدًا.",
  entryGone: "لم يعد هذا الإدخال موجودًا في CHARA Passport الخاص بك. أعد تحميل الصفحة.",
  limits: {
    worker_skills: "لقد بلغت الحد الأقصى للمهارات في CHARA Passport الخاص بك.",
    worker_languages: "لقد بلغت الحد الأقصى للغات في CHARA Passport الخاص بك.",
    worker_preferred_countries: "لقد بلغت الحد الأقصى للبلدان المفضلة في CHARA Passport الخاص بك.",
    worker_training: "لقد بلغت الحد الأقصى لإدخالات التدريب في CHARA Passport الخاص بك.",
    worker_education: "لقد بلغت الحد الأقصى لإدخالات التعليم في CHARA Passport الخاص بك.",
    worker_employment_history: "لقد بلغت الحد الأقصى لإدخالات السجل الوظيفي في CHARA Passport الخاص بك.",
    worker_preferred_industries: "لقد بلغت الحد الأقصى للقطاعات المفضلة في CHARA Passport الخاص بك.",
  },
  releaseOff: "البحث عن عمال غير متاح في الوقت الحالي.",
  wordingChanged: "تغيّر نص الموافقة. أعد تحميل الصفحة واقرأ الإصدار الحالي قبل التفعيل.",
  notActive: "لا يمكن إظهار بطاقتك ما دام حسابك معلّقًا أو قيد الحذف.",
  showCardFirst: "أظهر بطاقتك في البحث عن عمال أولًا.",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-page";

export default {
  title: "CHARA Passport",
  description: "ملفك كما يراه أصحاب العمل عندما تشاركه. يُحفظ كل جزء على حدة.",
  yourName: "اسمك",
  addHeadline: "أضف عنوانًا تعريفيًا وبلدك أدناه.",
  profileSections: "أقسام الملف",
  groups: {
    aboutYou: "عنك",
    experience: "الخبرة",
    lookingFor: "ما الذي تبحث عنه",
    visibility: "الظهور والمستندات",
  },
  links: {
    basics: "بياناتك",
    occupation: "المهنة",
    skills: "المهارات",
    languages: "اللغات",
    experience: "الخبرة والتوفر",
    education: "التعليم",
    training: "التدريب",
    employmentHistory: "السجل الوظيفي",
    countries: "البلدان",
    industries: "القطاعات",
    employmentTypes: "أنواع التوظيف",
    authorizations: "تصريح العمل",
    findWorkers: "البحث عن عمال",
    documents: "المستندات",
    accessLog: "سجل الوصول",
  },
  sections: {
    completeness: "الاكتمال",
    preferredCountries: "البلدان المفضلة",
    preferredIndustries: "القطاعات المفضلة",
    preferredEmploymentTypes: "أنواع التوظيف المفضلة",
    documents: "إدارة المستندات",
  },
  descriptions: {
    education: "المدارس والكليات والجامعات.",
    training: "الدورات والمؤهلات التي أكملتها.",
    employmentHistory: "الوظائف التي شغلتها، بالشهر.",
    authorizations: "البلدان التي يحق لك العمل فيها. أضف البلد فقط، وتاريخ انتهاء التصريح إن وُجد.",
    findWorkers: "يبحث أصحاب العمل وشركات الاستقدام عن العمال عبر البحث عن عمال. يرون بطاقتك فقط إذا فعّلتها، ولا يرون اسمك أبدًا.",
    documents: "أنت وحدك من يمكنه رؤية مستنداتك: فهي مخزّنة بشكل خاص ويمكنك تنزيلها أو إعادة تسميتها أو حذفها هنا.",
    accessLog: "في كل مرة تفتح فيها جهة أحد مستنداتك، يُسجَّل ذلك هنا مع التاريخ والوقت. إذا لم تتعرف على إدخال، فأبلغ عنه.",
  },
} satisfies Translation<typeof en>;

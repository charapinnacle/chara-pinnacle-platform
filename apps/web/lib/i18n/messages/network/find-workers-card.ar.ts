import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-card";

export default {
  experience: "الخبرة",
  availability: "التوفر",
  livesIn: "بلد الإقامة",
  languages: "اللغات",
  skills: "المهارات",
  preferredCountries: "الدول المفضلة",
  mayWorkIn: "يحق له العمل في",
  preferredIndustries: "القطاعات المفضلة",
  preferredEmploymentTypes: "أنواع التوظيف المفضلة",
  training: "التدريب",
  employmentHistory: "السجل الوظيفي",
  noneAdded: "لم يُضف شيء",
  occupationNotSet: "المهنة غير محددة",
  availableNow: "متاح الآن",
  availableFrom: (date: string) => `متاح ابتداءً من ${date}`,
  notAvailable: "غير متاح حاليًا",
  noExperience: "لا خبرة بعد",
  yearsOfExperience: (years: number) =>
    plural("ar", years, {
      zero: `${years} سنة خبرة`,
      one: "سنة خبرة واحدة",
      two: "سنتا خبرة",
      few: `${years} سنوات خبرة`,
      many: `${years} سنة خبرة`,
      other: `${years} سنة خبرة`,
    }),
  since: (month: string) => `منذ ${month}`,
  period: (from: string, to: string) => `من ${from} إلى ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role} في ${country}، ${period}`,
  shows: [
    "عنوانك التعريفي ومهنتك ومهاراتك وسنوات خبرتك",
    "لغاتك ومدى توفرك",
    "البلد الذي تعيش فيه والدول التي تفضلها والدول التي يحق لك العمل فيها",
    "التدريب والسجل الوظيفي والقطاعات المفضلة، فقط إذا فعّلتها",
  ],
  neverShows: [
    "اسمك أو صورتك",
    "بريدك الإلكتروني أو رقم هاتفك أو أي بيانات تواصل أخرى",
    "مستنداتك، مثل سيرتك الذاتية",
    "أسماء أصحاب العمل السابقين",
  ],
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./hero-search";

export default {
  searchJobs: "ابحث عن وظائف",
  what: "ماذا",
  whatHint: "المسمى الوظيفي أو المهارة أو المهنة",
  country: "البلد",
  anyCountry: "أي بلد",
  city: "المدينة",
  anyCity: "أي مدينة",
  noSuggestion: "لا توجد اقتراحات",
  noCountryMatches: "لا يوجد بلد مطابق",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-suggestions";

export default {
  criteria: {
    industry: { met: "يعمل في قطاعك", notMet: "لا يدرج قطاعك" },
    recruitment_type: {
      met: "يقدم نوع الاستقدام الذي تحتاجه",
      notMet: "لا يقدم نوع الاستقدام الذي تحتاجه",
    },
    capacity: {
      met: "تغطي الإعلانات الحالية عدد العمال الذي تحتاجه لكل مهنة",
      notMet: "لا تغطي الإعلانات الحالية عدد العمال الذي تحتاجه لكل مهنة",
    },
    available_before_start: {
      met: "يتوفر عدد كافٍ من العمال لكل مهنة بحلول تاريخ البدء",
      notMet: "لا يتوفر عدد كافٍ من العمال لكل مهنة بحلول تاريخ البدء",
    },
  },
  noSuggestions: {
    none: (countries: string) => `لا يوجد بعد شركاء مدرجون يخدمون هذه المهن في ${countries}`,
    recruitment: (countries: string) => `لا يوجد بعد شركاء استقدام مدرجون يخدمون هذه المهن في ${countries}`,
    staffing: (countries: string) => `لا يوجد بعد شركاء توريد عمالة مدرجون يخدمون هذه المهن في ${countries}`,
    both: (countries: string) => `لا يوجد بعد شركاء استقدام أو توريد عمالة مدرجون يخدمون هذه المهن في ${countries}`,
  },
  serves: (countries: string) => `الدول التي يخدمها: ${countries}`,
  recruits: (occupations: string) => `يستقدم لهذه المهن: ${occupations}`,
  supplies: (occupations: string) => `يورّد عمالة لهذه المهن: ${occupations}`,
  availableFrom: (available: string, date: string) => `متاح: ${available} اعتبارًا من ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} اعتبارًا من ${date}`,
  noListing: (occupations: string) => `لا توجد إعلانات: ${occupations}`,
  separator: ". ",
  coverageSeparator: "؛ ",
  kinds: {
    staffing: "شركة توريد عمالة",
    recruitmentAlsoStaffing: "شركة استقدام، تقدم أيضًا توريد العمالة",
    recruitment: "شركة استقدام",
  },
  count: (count: number) => `عدد الشركاء المقترحين: ${formatCount(count, "ar")}.`,
  countMore: (count: number) => `عدد الشركاء المقترحين: ${formatCount(count, "ar")}. يناسبك شركاء آخرون؛ ابحث عن البقية في الأدلة.`,
  planDisclosure:
    "لا يمكن لأحد أن يدفع مقابل ترتيب أعلى. إعلانات التوفر، التي يعتمد عليها معيارا السعة وتاريخ البدء، لا يمكن إضافتها إلا ضمن الحد المسموح في باقة الشريك.",
  criteriaMet: "المعايير المستوفاة",
  criteriaNotMet: "المعايير غير المستوفاة",
  criteriaMetBy: (name: string) => `المعايير التي يستوفيها ${name}`,
  criteriaNotMetBy: (name: string) => `المعايير التي لا يستوفيها ${name}`,
  availabilityConfirmed: (date: string) => `تم تأكيد التوفر في <time>${date}</time>`,
  emptyDescription: "ابحث عن شركاء في الأدلة، أو عد لاحقًا.",
  recruitmentPartners: "شركاء الاستقدام",
  staffingPartners: "شركاء توريد العمالة",
  suggestedPartners: "الشركاء المقترحون",
} satisfies Translation<typeof en>;

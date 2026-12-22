import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search";

const B = BRAND_NAME;

export default {
  title: "اعثر على فرصتك التالية",
  ignored: "تم تجاهل بعض خيارات البحث",
  activeFilters: "عوامل التصفية النشطة",
  removeFilter: "إزالة عامل التصفية",
  chips: {
    keyword: (value: string) => `الكلمة المفتاحية: ${value}`,
    country: (name: string) => `البلد: ${name}`,
    city: (name: string) => `المدينة: ${name}`,
    employer: (name: string) => `صاحب العمل: ${name}`,
    experience: (years: number) =>
      `خبرتي: ${plural("ar", years, { zero: `${years} سنة`, one: "سنة واحدة", two: "سنتان", few: `${years} سنوات`, many: `${years} سنة`, other: `${years} سنة` })}`,
    occupation: (name: string) => `المهنة: ${name}`,
    industry: (name: string) => `القطاع: ${name}`,
    employmentType: (type: string) => `نوع التوظيف: ${type}`,
    recruitment: (value: string) => `نطاق التوظيف: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `الحد الأدنى للراتب: ${amount} ${currency} ${period}`,
    accommodation: "يتوفر سكن",
    visaSupport: "يُقدَّم دعم التأشيرة",
  },
  results: {
    noMatch: "لا توجد وظائف تطابق بحثك",
    noneYet: "لا توجد وظائف شاغرة بعد",
    tryFewer: "جرّب عوامل تصفية أقل أو كلمة مفتاحية مختلفة.",
    checkBack: "عُد قريبًا.",
    clearFilters: "مسح عوامل التصفية",
    shown: (count: number) =>
      plural("ar", count, {
        one: "تُعرض وظيفة واحدة",
        two: "تُعرض وظيفتان",
        few: `تُعرض ${formatCount(count, "ar")} وظائف`,
        many: `تُعرض ${formatCount(count, "ar")} وظيفة`,
        other: `تُعرض ${formatCount(count, "ar")} وظيفة`,
      }),
    shownWithMore: (count: number) =>
      plural("ar", count, {
        one: "تُعرض وظيفة واحدة، والمزيد في الصفحة التالية",
        two: "تُعرض وظيفتان، والمزيد في الصفحة التالية",
        few: `تُعرض ${formatCount(count, "ar")} وظائف، والمزيد في الصفحة التالية`,
        many: `تُعرض ${formatCount(count, "ar")} وظيفة، والمزيد في الصفحة التالية`,
        other: `تُعرض ${formatCount(count, "ar")} وظيفة، والمزيد في الصفحة التالية`,
      }),
    posted: (date: string) => `نُشرت في <time>${date}</time>`,
    viewApplication: "عرض الطلب",
    viewApplicationOf: (title: string) => `عرض الطلب: ${title}`,
    showMore: "عرض المزيد من الوظائف",
    firstPage: "العودة إلى الصفحة الأولى",
  },
  heading: {
    place: (place: string) => `وظائف في ${place}`,
    occupationInPlace: (occupation: string, place: string) => `وظائف ${occupation} في ${place}`,
  },
  browse: {
    openVacancies: (count: number) =>
      plural("ar", count, {
        zero: `لا توجد وظائف شاغرة لدى أصحاب العمل على ${B}.`,
        one: `وظيفة شاغرة واحدة لدى أصحاب العمل على ${B}.`,
        two: `وظيفتان شاغرتان لدى أصحاب العمل على ${B}.`,
        few: `${formatCount(count, "ar")} وظائف شاغرة لدى أصحاب العمل على ${B}.`,
        many: `${formatCount(count, "ar")} وظيفة شاغرة لدى أصحاب العمل على ${B}.`,
        other: `${formatCount(count, "ar")} وظيفة شاغرة لدى أصحاب العمل على ${B}.`,
      }),
    alsoSearchedAs: (words: string) => `يُبحث عنها أيضًا باسم: ${words}.`,
    relatedSearches: "عمليات بحث ذات صلة",
    moreFilters: "ابحث باستخدام عوامل تصفية أكثر",
  },
  vacancy: {
    moreVacancies: "المزيد من الوظائف",
    report: "الإبلاغ",
    reportVacancy: "الإبلاغ عن هذه الوظيفة",
    reportCompany: "الإبلاغ عن هذه الشركة",
    notAvailable: "الوظيفة غير متاحة",
    noLongerAvailable: "لم تعد هذه الوظيفة متاحة",
  },
} satisfies Translation<typeof en>;

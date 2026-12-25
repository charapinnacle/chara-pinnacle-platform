import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search-errors";

export default {
  keywordTooLong: "استخدم 100 حرف أو أقل في الكلمة المفتاحية.",
  selectCountry: "اختر بلدًا من القائمة.",
  cityTooLong: "استخدم 100 حرف أو أقل في اسم المدينة.",
  employerLength: "استخدم من 2 إلى 100 حرف في اسم صاحب العمل.",
  experienceFormat: (max: number) => `أدخل خبرتك بعدد صحيح من السنوات من 0 إلى ${max}.`,
  selectOccupation: "اختر مهنة من القائمة.",
  selectIndustry: "اختر قطاعًا من القائمة.",
  selectEmploymentType: "اختر نوع التوظيف من القائمة.",
  salaryFormat: "أدخل مبلغًا أكبر من 0 وحتى 9999999.99، مثل 2800 أو 2800.50.",
  selectCurrency: "اختر عملة من القائمة.",
  selectPayPeriod: "اختر فترة الدفع من القائمة.",
  selectRecruitment: "اختر التوظيف المحلي أو الدولي.",
  currencyForSalary: "اختر عملة للحد الأدنى للراتب.",
  periodForSalary: "اختر فترة دفع للحد الأدنى للراتب.",
  invalidCursor: "رابط الصفحة غير صالح، لذلك تُعرض الصفحة الأولى.",
} satisfies Translation<typeof en>;

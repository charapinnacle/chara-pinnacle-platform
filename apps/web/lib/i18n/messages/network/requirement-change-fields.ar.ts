import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-change-fields";

export default {
  title: "العنوان",
  workers_needed: "عدد العمال",
  occupations: "المهن",
  country_code: "الدولة",
  countries: "دول الوجهة الإضافية",
  city_region: "المدينة أو المنطقة",
  industry_code: "القطاع",
  skills: "المهارات",
  experience_years: "الخبرة",
  start_date: "تاريخ البدء",
  duration_months: "مدة المشروع",
  employment_type: "نوع التوظيف",
  salary_min: "الحد الأدنى للراتب",
  salary_max: "الحد الأقصى للراتب",
  salary_currency: "العملة",
  salary_period: "فترة الدفع",
  accommodation: "السكن",
  work_permit_support: "دعم تصريح العمل",
  visa_support: "دعم التأشيرة",
  recruitment_preference: "تفضيل التوظيف",
  partner_need: "شركاء القوى العاملة",
  closes_on: "تاريخ الإغلاق",
} satisfies Translation<typeof en>;

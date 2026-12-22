import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./plan-catalogue";

export default {
  limits: {
    active_jobs: "الوظائف المفتوحة",
    members: "أعضاء الفريق",
    messages_per_month: "الرسائل شهريًا",
    active_requirements: "طلبات الاحتياج النشطة",
    partner_invitations_per_requirement: "دعوات الشركاء لكل طلب احتياج",
    markets: "الدول المخدومة",
    listed_occupations: "المهن المدرجة",
    workforce_listings: "قوائم القوى العاملة",
    job_order_responses_per_month: "العروض على طلبات العمالة شهريًا",
    candidate_submissions_per_month: "ترشيحات المرشحين شهريًا",
  },
  features: {
    shortlisting: "القائمة المختصرة",
    csv_export: "تصدير المتقدمين",
    available_workforce_search: "البحث عن القوى العاملة المتاحة",
    advanced_partner_search: "البحث المتقدم عن الشركاء",
    multi_country_requirements: "طلبات احتياج متعددة الدول",
    worker_search: "البحث عن العمال",
    advanced_worker_search: "البحث المتقدم عن العمال",
    analytics_advanced: "التحليلات المتقدمة",
    job_order_access: "الوصول إلى طلبات العمالة",
    employer_discovery: "اكتشاف أصحاب العمل",
    advanced_employer_discovery: "الاكتشاف المتقدم لأصحاب العمل",
    analytics_basic: "التحليلات الأساسية",
    analytics_enterprise: "تحليلات Enterprise",
    chara_match: "CHARA Match",
  },
} satisfies Translation<typeof en>;

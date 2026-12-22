import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-pricing";

export default {
  from: (price: string) => `ابتداءً من ${price}`,
  thenPrice: (price: string, per: string) => `ثم ${price} ${per} غير شامل ضريبة القيمة المضافة.`,
  limits: {
    activeJobs: (count: number) => `الوظائف النشطة: ${formatCount(count, "ar")}`,
    members: (count: number) => `أعضاء الفريق: ${formatCount(count, "ar")}`,
    activeRequirements: (count: number) => `طلبات الاحتياج النشطة: ${formatCount(count, "ar")}`,
    partnerInvitations: (count: number) => `دعوات الشركاء لكل طلب احتياج: ${formatCount(count, "ar")}`,
    markets: (count: number) => `الدول التي تخدمها: ${formatCount(count, "ar")}`,
    unlimitedMarkets: "الدول التي تخدمها: بلا حد",
    occupations: (count: number) => `المهن: ${formatCount(count, "ar")}`,
    unlimitedOccupations: "المهن: بلا حد",
    workforceListings: (count: number) => `إعلانات القوى العاملة: ${formatCount(count, "ar")}`,
    unlimitedWorkforceListings: "إعلانات القوى العاملة: بلا حد",
    jobOrderResponses: (count: number) => `العروض على طلبات العمالة شهريًا: ${formatCount(count, "ar")}`,
    unlimitedJobOrderResponses: "العروض على طلبات العمالة شهريًا: بلا حد",
    workforceRequestResponses: (count: number) => `العروض على طلبات القوى العاملة شهريًا: ${formatCount(count, "ar")}`,
    unlimitedWorkforceRequestResponses: "العروض على طلبات القوى العاملة شهريًا: بلا حد",
    candidateSubmissions: (count: number) => `الترشيحات شهريًا: ${formatCount(count, "ar")}`,
    unlimitedCandidateSubmissions: "الترشيحات شهريًا: بلا حد",
  },
  features: {
    shortlisting: "إدراج المتقدمين في القائمة المختصرة",
    csv_export: "تصدير قائمة المتقدمين بصيغة CSV",
    advanced_partner_search: "عوامل تصفية متقدمة للبحث عن الشركاء",
    available_workforce_search: "البحث عن القوى العاملة المتاحة",
    chara_match: "CHARA Match",
    job_order_access: "الوصول إلى طلبات العمالة",
    employer_discovery: "البحث عن أصحاب العمل حسب الوجهة والقطاع",
    advanced_employer_discovery: "البحث عن أصحاب العمل حسب المهنة والحجم، مع حفظ عمليات البحث",
  },
  contactSales: (plan: string) => `تواصل مع المبيعات بشأن ${plan}`,
  signUpFor: (plan: string) => `أنشئ حسابًا للاشتراك في ${plan}`,
  choose: (plan: string) => `اختر ${plan}`,
  plansForCompanies: "الباقات مخصصة للشركات. العمال لا يدفعون أبدًا.",
  plansForEmployers: "الباقات مخصصة لأصحاب العمل. العمال لا يدفعون أبدًا.",
  ownerManages: "يدير مالك مؤسستك أو أحد مسؤوليها باقتها.",
  finishSetup: "أكمل إعداد حسابك لاختيار باقة.",
  continueSetup: "متابعة الإعداد",
} satisfies Translation<typeof en>;

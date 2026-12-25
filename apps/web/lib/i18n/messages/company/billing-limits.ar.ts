import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-limits";

// The texts of one plan limit: its label, the counted noun, the usage, the refusal at the limit, the line of a limit of 0,
// and the comparison with the higher plans.
type LimitTexts = {
  label: string;
  noun: (count: number) => string;
  usage: (used: number, limit: number) => string;
  refused: string;
  notIncluded: string;
  notIncludedIn: (plan: string) => string;
  includes: (plan: string, value: number) => string;
  comparison: (parts: string) => string;
};

function arabic(label: string, base = label): LimitTexts {
  return {
    label,
    noun: (count) => plural("ar", count, { other: label }),
    usage: (used, limit) => `${label}: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")}`,
    refused: `${label}: بلغتَ الحد الأقصى في باقتك.`,
    notIncluded: `${base}: غير مشمولة في باقتك.`,
    notIncludedIn: (plan) => `${base}: غير مشمولة في باقتك ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "ar")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

export default {
  limits: {
    active_jobs: arabic("الوظائف المفتوحة"),
    members: arabic("أعضاء الفريق"),
    markets: arabic("الدول التي تخدمها"),
    listed_occupations: arabic("المهن المدرجة"),
    workforce_listings: arabic("إعلانات القوى العاملة"),
    candidate_submissions_per_month: arabic("الترشيحات هذا الشهر", "الترشيحات"),
    messages_per_month: arabic("الرسائل هذا الشهر", "الرسائل"),
    active_requirements: arabic("طلبات الاحتياج المفتوحة"),
    partner_invitations_per_requirement: arabic("الدعوات"),
  },
  responses: {
    jobOrders: arabic("العروض على طلبات العمالة هذا الشهر", "العروض على طلبات العمالة"),
    workforceRequests: arabic("العروض على طلبات القوى العاملة هذا الشهر", "العروض على طلبات القوى العاملة"),
  },
  items: arabic("العناصر"),
  genericLimit: "بلغتَ الحد الأقصى في باقتك.",
  onPlan: (usage: string, plan: string) => `${usage} في باقتك ${plan}.`,
  onYourPlan: (usage: string) => `${usage} في باقتك.`,
  resetsOn: (date: string) => `يبدأ العد من جديد في ${date}.`,
  noLimit: (plan: string) => `${plan} – بلا حد`,
  separator: "؛ ",
  unlimited: "غير محدود",
  usedOf: (used: number, limit: number) => `${formatCount(used, "ar")} من ${formatCount(limit, "ar")}`,
  upgradeToAddMore: "<link>رقِّ باقتك</link> لإضافة المزيد.",
} satisfies Translation<typeof en>;

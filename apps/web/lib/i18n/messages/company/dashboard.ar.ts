import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard";

export default {
  title: "لوحة التحكم",
  status: "الحالة: ",
  planStatus: { trialing: "تجريبي", active: "نشط", past_due: "متأخر السداد", free: "الباقة المجانية" },
  daysLeft: (days: number) =>
    plural("ar", days, {
      zero: "لم يبقَ أي يوم",
      one: "بقي يوم واحد",
      two: "بقي يومان",
      few: `بقيت ${days} أيام`,
      many: `بقي ${days} يومًا`,
      other: `بقي ${days} يوم`,
    }),
  plan: "الباقة",
  trialEnds: (daysLeft: string) => `تنتهي الفترة التجريبية في <date></date> (${daysLeft})`,
  nextBillingDate: "موعد الفوترة القادم: <date></date>",
  choosePlan: "اختر باقة",
  manageBilling: "إدارة الفوترة",
  askOwnerToChoosePlan: "تواصل مع مالك شركتك أو أحد مسؤوليها لاختيار باقة.",
  trialEndsOn: (daysLeft: string) => `تنتهي فترتك التجريبية المجانية في <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "اختر باقة لتبقى وظائفك مفتوحة",
  subscriptionEnded: "انتهى اشتراكك. أنت الآن على الباقة المجانية: أُوقفت الوظائف التي تتجاوز حدّها، وتعطّلت التغييرات على المتقدمين.",
  stage: "المرحلة",
  total: "المجموع",
  viewAll: "عرض الكل",
  enterYourCode: "أدخل الرمز",
  completeTwoStepCheck: "أكمل التحقق بخطوتين",
} satisfies Translation<typeof en>;

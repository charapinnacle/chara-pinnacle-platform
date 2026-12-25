import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-eligibility";

export default {
  heading: "أهليتك لتقديم عرض",
  responded: "قدّمت شركتك عرضًا على طلب العمالة هذا.",
  seeResponse: "عرض عرضك",
  canRespondUsage: (used: number, limit: number) =>
    `يمكنك تقديم عرض: استُخدم ${formatCount(used, "ar")} من أصل ${formatCount(limit, "ar")} من العروض المتاحة هذا الشهر`,
  canRespond: "يمكنك تقديم عرض على طلب العمالة هذا.",
  offerUpTo: (count: number) =>
    `يمكنك عرض ما يصل إلى ${plural("ar", count, {
      zero: `${formatCount(count, "ar")} عامل`,
      one: "عامل واحد",
      two: "عاملين",
      few: `${formatCount(count, "ar")} عمال`,
      many: `${formatCount(count, "ar")} عاملًا`,
      other: `${formatCount(count, "ar")} عامل`,
    })}.`,
  respond: "تقديم عرض",
  usedThisMonth: (used: number, limit: number) =>
    `استخدمت ${formatCount(used, "ar")} من أصل ${formatCount(limit, "ar")} من العروض المتاحة هذا الشهر.`,
  countRestarts: (date: string) => `يبدأ العدّ من جديد في ${date}.`,
  commitmentOwner: "يجب أن يوافق مالك شركتك على الالتزام بأن يدفع صاحب العمل قبل أن تتمكن شركتك من تقديم عروض.",
  plan: "يتطلب تقديم العروض على طلبات العمالة باقة شريك مدفوعة.",
  choosePlan: "اختيار باقة",
  ownersChoosePlan: "يختار مالكو شركتك ومسؤولوها الباقة.",
  licence: (country: string) => `يلزم ترخيص خاص بـ${country} لتقديم عرض على طلب العمالة هذا.`,
  addLicence: "إضافة ترخيص",
  ownersAddLicences: "يضيف مالكو شركتك ومسؤولوها التراخيص في ملف القوى العاملة.",
  cannotRespond: "لا يمكن لشركتك تقديم عرض على طلب العمالة هذا في الوقت الحالي.",
  notOpen: "طلب العمالة هذا لا يقبل العروض في الوقت الحالي.",
} satisfies Translation<typeof en>;

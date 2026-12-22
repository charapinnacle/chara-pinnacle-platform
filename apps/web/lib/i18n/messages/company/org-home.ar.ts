import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-home";

export default {
  title: "المؤسسة",
  suspendedTitle: "هذه المؤسسة معلّقة",
  suspendedDescription:
    "وظائفها الشاغرة والمتقدمون إليها والفوترة غير متاحة. راجع البريد الإلكتروني الذي أرسلناه إلى المالك والمسؤولين لمعرفة الأسباب وكيفية الرد.",
  getSetUp: "ابدأ الإعداد",
  doneOf: (done: number, total: number) => `تم ${formatCount(done, "ar")} من ${formatCount(total, "ar")}`,
  firstStepsDone: "الخطوات الأولى المكتملة",
  doneSr: " (تم)",
  createOrganisation: "أنشئ مؤسستك",
  twoStep: "فعّل التحقق بخطوتين",
  publishVacancy: "انشر أول وظيفة شاغرة",
  inviteMember: "ادعُ عضوًا إلى الفريق",
  choosePlan: "اختر باقة",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-analytics";

export default {
  title: "التحليلات",
  description: {
    employer: "كيف تتعامل شركتك مع الشركاء على الشبكة: أعداد فقط، دون الكشف أبدًا عن الشريك الذي قام بالإجراء.",
    partner: "أداء شركتك على شبكة الشركاء: أعداد فقط، دون الكشف أبدًا عمّن شاهد ملفك أو قام بإجراء.",
  },
  periodLabel: "الفترة",
  periods: { "7d": "آخر 7 أيام", "30d": "آخر 30 يومًا", "90d": "آخر 90 يومًا", "12m": "آخر 12 شهرًا" },
  metrics: {
    partner: {
      profile_views: "مشاهدات الملف",
      inquiries: "الاستفسارات الواردة",
      invitations: "الدعوات الواردة",
      responses: "العروض المرسلة",
      selections: "مرات الاختيار",
      submissions: "المرشحون المقدَّمون",
      hires: "التعيينات",
    },
    employer: {
      profile_views: "مشاهدات الملف",
      inquiries: "الاستفسارات المرسلة",
      invitations: "الدعوات المرسلة",
      responses: "العروض الواردة",
      selections: "الشركاء المختارون",
      submissions: "المرشحون الواردون",
      hires: "التعيينات",
    },
  },
  fewerThan: (threshold: number) => `أقل من ${threshold}`,
  comparePlans: "قارن الباقات",
  notInPlan: {
    title: "باقتك لا تتضمن التحليلات",
    partner: "تحتسب الباقات المدفوعة مشاهدات الملف والدعوات والعروض.",
    employer: "تحتسب الباقات المدفوعة الدعوات التي ترسلها والعروض التي تتلقاها والمرشحين الذين يقدمهم الشركاء.",
    ownerCanChange: "يمكن لمالك شركتك أو أحد مسؤوليها تغيير الباقة.",
  },
  noActivity: {
    title: "لا يوجد نشاط بعد",
    partner: "تظهر الأرقام في اليوم التالي لتفاعل أصحاب العمل أو الشركاء مع ملفك.",
    employer: "تظهر الأرقام في اليوم التالي لدعوتك الشركاء أو ردّ الشركاء على طلبات الاحتياج الخاصة بك.",
    updateProfile: "حدّث ملفك",
  },
  downloadCsv: "تنزيل ملف CSV",
  breakdownsInProfessional: "التفصيل حسب الدولة والمهنة متاح في باقة Professional.",
  byCountry: {
    title: "حسب الدولة",
    partner: "دولة الشركة التي شاهدت ملفك أو تعاملت معك.",
    employer: "دولة الشريك الذي تعامل معك.",
    rowHeader: "الدولة",
  },
  byOccupation: {
    title: "حسب المهنة",
    description: "مهن طلب الاحتياج من القوى العاملة. يُحتسب الطلب الذي يشمل عدة مهن ضمن كل واحدة منها.",
    rowHeader: "المهنة",
  },
  profileViewNote: "تُحتسب مشاهدة الملف مرة واحدة لكل شركة في اليوم. لا أحد يرى من شاهد ملفك.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `يظهر العدد الأقل من ${threshold} بصيغة «${fewerThan}»، فلا يمكن التعرف على أي شركة من خلاله.`,
  totals: "الإجماليات",
  periodRange: (from: string, to: string) => `من ${from} إلى ${to}`,
  metric: "المؤشر",
  count: "العدد",
  nothingToBreakDown: "لا يوجد ما يمكن تفصيله في هذه الفترة.",
  exportRefusals: {
    notFound: "غير موجود",
    notInPlan: "باقتك لا تتضمن تصدير التحليلات، بينما تتضمنه باقة Enterprise.",
  },
} satisfies Translation<typeof en>;

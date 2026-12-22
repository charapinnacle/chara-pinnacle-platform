import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-partner";

export default {
  title: "الترشيحات",
  description: "المرشحون الذين طلبت شركتك ترشيحهم لأصحاب العمل، الأحدث أولًا. لا يُرشَّح المرشح إلا بعد موافقته.",
  candidates: "المرشحون",
  submitCandidate: "ترشيح مرشح",
  cannotSubmitMore: "لا يمكن لشركتك ترشيح مزيد من المرشحين لطلب الاحتياج هذا حاليًا.",
  seeResponse: "عرض ردّك",
  newIntro:
    "يتلقى المرشح طلبًا عبر البريد الإلكتروني وفي حساب العامل الخاص به، أو دعوة لإنشاء حساب. لا يصل شيء إلى صاحب العمل حتى يوافق المرشح ويختار المستندات التي يشاركها.",
  usage: (used: number, limit: number) => `تم استخدام ${formatCount(used, "ar")} من ${formatCount(limit, "ar")} ترشيحًا هذا الشهر`,
  seeRequirementCandidates: "عرض مرشحي طلب الاحتياج هذا",
  cannotSubmit:
    "لا يمكن لشركتك ترشيح مرشحين لطلب الاحتياج هذا حاليًا: يجب أن يختار صاحب العمل شركتك أو يسمح لها بترشيح مرشحين، وأن يكون طلب الاحتياج مفتوحًا.",
  emptyTitle: "لم يتم ترشيح أي مرشح بعد",
  emptyCanSubmit: "اطلب إذن المرشح لترشيحه. يرى صاحب العمل المرشح بعد موافقته.",
  emptyCannotSubmit: "بعد أن يختار صاحب العمل شركتك أو يسمح لها بترشيح مرشحين، يمكنك طلب إذن المرشحين لترشيحهم.",
  seeResponses: "عرض ردودك",
  cursorIgnored: "تلك الصفحة لم تعد موجودة، لذا يُعرض أحدث المرشحين.",
  count: (count: number) =>
    plural("ar", count, {
      zero: "لا يوجد مرشحون",
      one: "مرشح واحد",
      two: "مرشحان",
      few: `${formatCount(count, "ar")} مرشحين`,
      many: `${formatCount(count, "ar")} مرشحًا`,
      other: `${formatCount(count, "ar")} مرشح`,
    }),
  newest: (count: number) => `أحدث المرشحين: ${formatCount(count, "ar")}`,
  hidden: "مخفي بقرار إشراف",
  hiddenEffect: "لم يعد صاحب العمل يرى هذا المرشح.",
  seeReasons: "عرض الأسباب وكيفية الاعتراض",
  yourNote: (note: string) => `ملاحظتك: ${note}`,
  stagesOf: (name: string) => `مراحل ${name}`,
  stagesOfCandidate: "مراحل المرشح",
  showMore: "عرض مزيد من المرشحين",
  firstPage: "العودة إلى الصفحة الأولى",
  nextSteps: {
    awaiting_candidate: "لم يرد المرشح بعد. لا يصل شيء إلى صاحب العمل حتى يوافق.",
    declined_by_candidate: "رفض المرشح. لم تتم مشاركة أي شيء مع صاحب العمل.",
    expired: "لم يرد المرشح في الوقت المحدد. لم تتم مشاركة أي شيء مع صاحب العمل.",
    submitted: "وافق المرشح. يمكن لصاحب العمل الاطلاع على الملف والمستندات التي اختارها المرشح.",
    viewed: "فتح صاحب العمل ملف المرشح.",
    shortlisted: "أضاف صاحب العمل المرشح إلى القائمة المختصرة.",
    interview: "يجري صاحب العمل مقابلة مع المرشح.",
    offer: "يقدّم صاحب العمل عرض عمل للمرشح.",
    hired: "حدّد صاحب العمل المرشح على أنه تم توظيفه.",
    rejected: "لم يختر صاحب العمل المرشح.",
    withdrawn: "انسحب المرشح. لم يعد بإمكان صاحب العمل فتح المستندات.",
  },
  closedNextStep: "أُغلق ترشيح المرشحين لشركتك في طلب الاحتياج هذا، لذا انتهى هذا الطلب قبل أن يرد المرشح. لم تتم مشاركة أي شيء مع صاحب العمل.",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { en } from "./invitation-inbox";

export default {
  title: "الدعوات",
  description: "طلبات الاحتياج من العمالة التي دعا أصحاب العمل شركتك إليها، الأحدث أولًا. افتح أحدها لقراءته وقبول الدعوة أو رفضها.",
  filterByStatus: "التصفية حسب الحالة",
  all: "الكل",
  noneWithStatus: (status: string) => `لا توجد دعوات بالحالة: ${status}`,
  showAll: "عرض كل الدعوات",
  noneYet: "لا توجد دعوات بعد",
  noneYetDescription:
    "يدعو أصحاب العمل شركات الاستقدام وشركات توريد العمالة المدرجة إلى طلبات الاحتياج لديهم. يُبلَّغ المالكون والمسؤولون في شركتك بالبريد الإلكتروني عند وصول دعوة.",
  pageGone: "تلك الصفحة لم تعد موجودة، لذا تُعرض أحدث الدعوات.",
  shown: (count: number) => `الدعوات المعروضة: ${formatCount(count, "ar")}`,
  shownMore: (count: number) => `الدعوات المعروضة: ${formatCount(count, "ar")}، والمزيد في الصفحة التالية`,
  starts: (date: string) => `يبدأ في <time>${date}</time>`,
  invited: (date: string) => `تاريخ الدعوة: <time>${date}</time>`,
  showMore: "عرض المزيد من الدعوات",
  firstPage: "العودة إلى الصفحة الأولى",
  metaTitle: "دعوة",
  invitedYourCompany: (employer: string, date: string) => `دعا صاحب العمل <employer>${employer}</employer> شركتك في <time>${date}</time>.`,
  status: "الحالة",
  answered: (date: string) => `تاريخ الرد: <time>${date}</time>`,
  nextSteps: {
    invited: "اقرأ طلب الاحتياج، ثم اقبل الدعوة أو ارفضها. يرى صاحب العمل ردك.",
    viewed: "اقرأ طلب الاحتياج، ثم اقبل الدعوة أو ارفضها. يرى صاحب العمل ردك.",
    accepted: "قبلت هذه الدعوة ويمكن لصاحب العمل رؤية ذلك. أرسل عرضك مع مقترحك.",
    declined: "رفضت هذه الدعوة. يمكن لصاحب العمل رؤية ردك وسببك.",
    responded: "قدّمت عرضًا على هذه الدعوة. افتح عرضك لقراءته أو تغييره أو سحبه.",
    withdrawn: "سحب صاحب العمل هذه الدعوة، لذا لم يعد من الممكن الرد عليها.",
    expired: "أُغلق طلب الاحتياج قبل الرد على الدعوة، لذا انتهت صلاحيتها.",
  },
  yourReason: (reason: string) => `سببك: ${reason}`,
  requirementNotOpen: (status: string) => `حالة طلب الاحتياج حاليًا: ${status}، لذا لا يمكن للشركاء تقديم عروض عليه الآن.`,
  requirementStatusInSentence: requirementLabels("ar").status,
  changesTitle: "التغييرات منذ دعوتك",
  changesIntro: "التغييرات التي حفظها صاحب العمل على طلب الاحتياج هذا منذ دعوة شركتك، مع القيم قبلها وبعدها.",
  changesEmpty: "لم يغيّر صاحب العمل طلب الاحتياج منذ دعوة شركتك.",
  theRequirement: "طلب الاحتياج",
  closedNotice: "هذه الدعوة مغلقة، لذا يُعرض عنوانها وصاحب العمل فقط.",
  backToInvitations: "العودة إلى الدعوات",
  respondMetaTitle: "تقديم عرض على دعوة",
  respondTitle: "تقديم عرض على هذه الدعوة",
  respondCrumb: "تقديم عرض",
} satisfies Translation<typeof en>;

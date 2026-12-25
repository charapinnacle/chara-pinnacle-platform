import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-pages";

export default {
  vacancies: "الوظائف",
  vacancy: "الوظيفة",
  newVacancy: "وظيفة جديدة",
  editVacancy: "تعديل الوظيفة",
  preview: "معاينة",
  edit: "تعديل",
  createVacancy: "إنشاء وظيفة",
  noStatus: {
    draft: "لا توجد وظائف في المسودات",
    open: "لا توجد وظائف مفتوحة",
    paused: "لا توجد وظائف متوقفة مؤقتًا",
    closed: "لا توجد وظائف مغلقة",
    filled: "لا توجد وظائف مشغولة",
  },
  showAll: "عرض كل الوظائف",
  noneYet: "لا توجد وظائف بعد",
  noneYetManager: "أنشئ أول وظيفة كمسودة وعاينها قبل أن تصبح علنية.",
  noneYetMember: "ينشئ المالك أو المسؤول وظائف شركتك.",
  howToAppeal: "كيفية التظلم",
  showMore: "عرض المزيد من الوظائف",
  backToNewest: "العودة إلى أحدث الوظائف",
  hidden: "أخفى المشرفون هذه الوظيفة، لذا فهي غير علنية. أُرسلت الأسباب بالبريد الإلكتروني إلى المالك والمسؤولين.",
  appealRoute: "للتظلم، اتبع الخطوات الموضحة في صفحة <link>إجراءات الشكاوى والنزاعات</link>.",
  seeDecision: "عرض القرار والتظلم منه",
  editTheVacancy: "تعديل الوظيفة",
  applicants: "المتقدمون",
  previewAsCandidates: "المعاينة كما يراها المرشحون",
  editDescription: (title: string, status: string) => `${title}. الحالة: ${status}. الحفظ لا يغيّر الحالة.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. الحالة: ${status}. الحفظ لا يغيّر الحالة، وتظهر التغييرات في الصفحة العامة فورًا.`,
  filledFinal: "تم شغل هذه الوظيفة. الوظيفة المشغولة نهائية، لذا لم يعد بالإمكان تغييرها.",
  hiddenEdit:
    "أخفى المشرفون هذه الوظيفة. حفظ تغييراتك لا يجعلها علنية من جديد؛ للتظلم، اتبع الخطوات الموضحة في صفحة <link>إجراءات الشكاوى والنزاعات</link>.",
  hiddenEditDecision: "أخفى المشرفون هذه الوظيفة. حفظ تغييراتك لا يجعلها علنية من جديد؛ للتظلم، <link>اعرض القرار وتظلّم منه</link>.",
  cancelBack: "إلغاء والعودة إلى الوظيفة",
  goBack: "العودة إلى الوظيفة",
  previewNotPublic: "معاينة - غير علنية",
  newDescription: (name: string) => `${name}. تُحفظ الوظيفة كمسودة ولا تكون علنية.`,
} satisfies Translation<typeof en>;

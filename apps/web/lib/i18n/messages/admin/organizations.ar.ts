import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./organizations";

export default {
  title: "المؤسسات",
  organisation: "المؤسسة",
  searchLabel: "البحث عن المؤسسات",
  searchHint: "جزء من الاسم المعروض أو الاسم القانوني أو اسم العنوان، أو معرّف المؤسسة.",
  noneFound: "لم يُعثر على مؤسسات",
  loadFailed: "تعذّر تحميل المؤسسات",
  resultsCaption: "المؤسسات",
  resultColumns: ["المؤسسة", "الاسم القانوني", "اسم العنوان", "الحالة"],
  backToSearch: "العودة إلى البحث عن المؤسسات",
  details: { legalName: "الاسم القانوني", addressName: "اسم العنوان", organisationId: "معرّف المؤسسة", status: "الحالة" },
  members: "الأعضاء",
  memberColumns: ["العضو", "الدور", "تاريخ الانضمام"],
  notAccepted: "لم يُقبل بعد",
  vacancies: "الوظائف",
  vacanciesNote: "آخر 100 وظيفة. لا يظهر المتقدمون هنا.",
  noVacancies: "ليست لدى هذه المؤسسة وظائف.",
  vacancyColumns: ["الوظيفة", "الحالة", "الظهور"],
  partnerProfile: "ملف الشريك",
  partnerProfileNote:
    "يؤدي إخفاء الملف إلى إزالته هو وإعلاناته وإدراجاته في الأدلة من العرض العام. يُرسَل إلى المالك والمسؤولين بريد إلكتروني بالأسباب.",
  visibility: "الظهور",
  reinstate: "إعادة تفعيل هذه المؤسسة",
  suspend: "تعليق هذه المؤسسة",
  reinstateNote: "تعود وظائفها وملف الشريك الخاص بها، باستثناء ما أُخفي منها بشكل مستقل. يُرسَل بريد إلكتروني إلى المالك والمسؤولين.",
  suspendNote:
    "تُزال وظائفها الظاهرة وملف الشريك الخاص بها من العرض العام، ويُسجَّل خروج أعضائها، ويُرسَل إلى مالكها ومسؤوليها بريد إلكتروني بالأسباب. يبقى الاشتراك كما هو.",
} satisfies Translation<typeof en>;

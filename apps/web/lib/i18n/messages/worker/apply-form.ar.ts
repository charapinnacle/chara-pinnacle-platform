import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./apply-form";

export default {
  failureTitle: "تعذّر إرسال طلبك",
  coverNote: "رسالة تعريفية (اختياري)",
  documents: "المستندات التي ستتم مشاركتها",
  noDocuments: "ليست لديك مستندات بعد. لا يزال بإمكانك التقديم، أو <link>إضافة مستندات أولًا</link>.",
  consent: (employer: string) => `أوافق على مشاركة المستندات المحددة مع ${employer} لهذا الطلب`,
  submitting: "جارٍ الإرسال",
  submit: "إرسال الطلب",
  crossBorder:
    "قد يخضع التوظيف عبر الحدود لمتطلبات قانونية، مثل تصاريح العمل والتأشيرات. تحقق مما ينطبق عليك وعلى بلد صاحب العمل قبل أن تقبل أي عرض.",
  errors: {
    coverNoteTooLong: (max: number) =>
      `يجب ألا يتجاوز طول الرسالة التعريفية ${plural("ar", max, { zero: `${max} حرف`, one: "حرفًا واحدًا", two: "حرفين", few: `${max} أحرف`, many: `${max} حرفًا`, other: `${max} حرف` })}`,
    tooManyDocuments: (max: number) =>
      `اختر ${plural("ar", max, { zero: `${max} مستند`, one: "مستندًا واحدًا", two: "مستندين", few: `${max} مستندات`, many: `${max} مستندًا`, other: `${max} مستند` })} كحد أقصى`,
    consentRequired: "أكّد موافقتك على مشاركة المستندات المحددة.",
  },
  hiringRules: {
    region: "قواعد التوظيف الخاصة ببلدك",
    headings: {
      licensed_partner_required: "قدّم عبر شريك استقدام مرخّص",
      blocked: "لا يمكن التقديم المباشر من بلدك",
    },
    findLicensedPartners: "ابحث عن شركاء استقدام مرخّصين",
  },
  notAccepting: "لم تعد هذه الوظيفة تقبل الطلبات",
  findVacancies: "ابحث عن وظائف",
} satisfies Translation<typeof en>;

import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-commitment";

export default {
  label: "لا نتقاضى من العمال أي رسوم استقدام أو تكاليف مرتبطة بها",
  required: "يرجى تأكيد الالتزام للمتابعة.",
  workersNeverPay: `لا يدفع العمال أي رسوم أبدًا للحصول على وظيفة عبر ${BRAND_NAME}`,
  blocked: {
    ownerOutdated:
      "تغيّر الالتزام بأن يدفع صاحب العمل. وافق على النسخة المحدّثة لتتمكن شركتك من جديد من تقديم العروض على طلبات العمالة وترشيح المرشحين.",
    owner: "وافق على الالتزام بأن يدفع صاحب العمل لتتمكن شركتك من تقديم العروض على طلبات العمالة وترشيح المرشحين.",
    memberOutdated: "يجب أن يوافق المالك على الالتزام المحدّث قبل أن تتمكن من تقديم العروض على طلبات العمالة أو ترشيح المرشحين.",
    member: "يجب أن يوافق المالك على الالتزام بأن يدفع صاحب العمل قبل أن تتمكن من تقديم العروض على طلبات العمالة أو ترشيح المرشحين.",
  },
  draft: "مسودة",
  version: (version: number, date: string) => `الإصدار ${version} · ${date}`,
  whatChanged: "ما الذي تغيّر:",
  fullTextOf: (title: string) => `من «${title}» (يفتح في علامة تبويب جديدة)`,
  failureTitle: "تعذّر قبول الالتزام",
  saving: "جارٍ الحفظ...",
  accept: "قبول الالتزام",
  acceptAndContinue: "موافقة ومتابعة",
  accepted: "تم قبول الالتزام",
  acceptedDescription: "يمكن لشركتك من جديد تقديم العروض على طلبات العمالة وترشيح المرشحين.",
  reviewAndAccept: "مراجعة وقبول",
  changedTitle: "تغيّر الالتزام بأن يدفع صاحب العمل",
  acceptTitle: "وافق على الالتزام بأن يدفع صاحب العمل",
  meta: (title: string, version: number, date: string) => `${title}، الإصدار ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}، الإصدار ${version} · ${date} · مسودة - لم يعتمدها المستشار القانوني بعد`,
  untilAccepted: "إلى أن توافق عليه، لا يمكن لشركتك تقديم العروض على طلبات العمالة أو ترشيح المرشحين.",
  notNow: "ليس الآن",
  releaseOff: "التسجيل لشركات الاستقدام وشركات توريد العمالة غير متاح حاليًا.",
  suspended: "هذه المؤسسة معلّقة، لذا لا يمكن قبول الالتزام.",
  changed: "تغيّر الالتزام منذ فتح هذه الصفحة. أعد تحميل الصفحة لقراءة النسخة الحالية.",
} satisfies Translation<typeof en>;

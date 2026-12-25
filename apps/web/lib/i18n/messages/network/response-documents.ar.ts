import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-documents";

export default {
  scan: { pending: "قيد الفحص", skipped: "جاهز", clean: "جاهز", rejected: "مرفوض: ليس ملف PDF صالحًا" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "تعذّر إرسال الملف.",
  sendTimeout: (fileName: string) => `${fileName}: استغرق الإرسال وقتًا طويلًا جدًا، لذا تم إيقافه. تحقق من اتصالك وحاول مرة أخرى.`,
  sendFailed: (fileName: string) => `${fileName}: تعذّر إرسال الملف. حاول مرة أخرى.`,
  sentChecking: (fileName: string) => `${fileName}: تم الإرسال، والملف قيد الفحص.`,
  removed: (fileName: string) => `${fileName}: تمت الإزالة.`,
  notRemoved: "لم يُزل المستند",
  notRemovedTryAgain: "لم يُزل المستند. حاول مرة أخرى.",
  legend: "المستندات الداعمة (اختيارية)",
  description: (limit: string) => `${limit}: ملفات PDF لا يتجاوز حجم كل منها 15 ميغابايت. لا يمكن فتحها إلا لأعضاء صاحب العمل وشركتك.`,
  attached: "المستندات المرفقة",
  remove: "إزالة",
  sending: (fileName: string) => `جارٍ إرسال ${fileName}`,
  addFiles: "إضافة ملفات PDF",
  stillChecking: "لا يزال أحد الملفات قيد الفحص. إذا استمر ذلك، فأزله وأضف الملف مرة أخرى.",
  checkAgain: "التحقق مرة أخرى",
  notOpened: "تعذّر فتح المستند",
  notOpenedTryAgain: "تعذّر فتح المستند. حاول مرة أخرى.",
  none: "لا توجد مستندات داعمة.",
  list: "المستندات الداعمة",
  open: "فتح",
} satisfies Translation<typeof en>;

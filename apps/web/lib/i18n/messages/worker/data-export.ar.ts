import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./data-export";

export default {
  title: "تنزيل بياناتي",
  sectionTitle: "نسخة من بياناتك",
  sectionDescription:
    "ملف واحد يضم البيانات التي نحتفظ بها عنك: حسابك وملفك ومستنداتك وطلبات التوظيف والموافقات والإشعارات والنشاط، بتنسيق قابل للقراءة آليًا (JSON).",
  readyAnnouncement: "بياناتك جاهزة للتنزيل.",
  couldNotRequest: "تعذّر طلب بياناتك",
  takingAWhile: "يستغرق تجهيز بياناتك بعض الوقت. سنرسل إليك بريدًا إلكترونيًا عندما تصبح جاهزة.",
  nextRequest: (date: string) => `يمكنك طلب تصدير جديد اعتبارًا من ${date}.`,
  confirmTitle: "هل تريد تجهيز نسخة من بياناتك؟",
  confirmBody: "نجمع بياناتك في ملف واحد. قد يستغرق ذلك بضع دقائق. نرسل إليك بريدًا إلكترونيًا عندما يصبح جاهزًا، ويمكنك بعدها تنزيله من هنا لبضعة أيام.",
  cancel: "إلغاء",
  preparingToast: "نحن نجهّز بياناتك",
  prepare: "تجهيز بياناتي",
  yourExports: "عمليات التصدير الخاصة بك",
  noExports: "لا توجد عمليات تصدير بعد",
  noExportsDescription: "تظهر هنا النسخة التي تطلبها عندما تصبح جاهزة.",
  couldNotDownload: "تعذّر تنزيل بياناتك",
  requestedOn: (date: string) => `طُلبت في ${date}`,
  availableUntil: (date: string) => `متاحة حتى ${date}`,
  failed: "حدث خطأ أثناء تجهيز هذه النسخة. اطلب نسخة جديدة.",
  willEmail: "سنرسل إليك بريدًا إلكترونيًا عندما تصبح جاهزة.",
  downloadStarting: "يبدأ التنزيل الآن",
  download: "تنزيل",
  exportOf: (date: string) => `التصدير بتاريخ ${date}`,
  states: { preparing: "قيد التجهيز", ready: "جاهز للتنزيل", expired: "منتهي الصلاحية", failed: "تعذّر التجهيز" },
  pending: "يجري تجهيز تصدير بالفعل. سنرسل إليك بريدًا إلكترونيًا عندما يصبح جاهزًا.",
  recent: "لقد طلبت تصديرًا مؤخرًا. حاول مرة أخرى لاحقًا.",
  notIncluded: (count: number) =>
    plural("ar", count, {
      zero: `لم يُضمَّن ${count} مستند (راجع README.txt)`,
      one: "لم يُضمَّن مستند واحد (راجع README.txt)",
      two: "لم يُضمَّن مستندان (راجع README.txt)",
      few: `لم تُضمَّن ${count} مستندات (راجع README.txt)`,
      many: `لم يُضمَّن ${count} مستندًا (راجع README.txt)`,
      other: `لم يُضمَّن ${count} مستند (راجع README.txt)`,
    }),
  unavailable: "تصدير البيانات غير متاح حاليًا.",
  noLongerAvailable: "لم يعد هذا التصدير متاحًا. اطلب تصديرًا جديدًا.",
  tooManyFiles: "تم فتح عدد كبير جدًا من الملفات في وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.",
} satisfies Translation<typeof en>;

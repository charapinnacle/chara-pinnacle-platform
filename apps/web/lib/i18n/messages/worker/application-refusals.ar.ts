import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-refusals";

export default {
  fields: { first_name: "الاسم الأول", last_name: "اسم العائلة", current_country: "بلد الإقامة الحالي", occupation_id: "المهنة" },
  fieldsInSentence: { first_name: "الاسم الأول", last_name: "اسم العائلة", current_country: "بلد الإقامة الحالي", occupation_id: "المهنة" },
  addField: {
    first_name: "أضف الاسم الأول",
    last_name: "أضف اسم العائلة",
    current_country: "أضف بلد الإقامة الحالي",
    occupation_id: "أضف المهنة",
  },
  completePassport: "أكمل CHARA Passport الخاص بك قبل التقديم.",
  openPassport: "افتح CHARA Passport",
  addFields: (fields: string) => `أضف ${fields} إلى CHARA Passport قبل التقديم.`,
  rateLimitedLater: "لقد أرسلت طلبات كثيرة في وقت قصير. حاول مرة أخرى لاحقًا.",
  rateLimitedIn: (inMinutes: string) => `لقد أرسلت طلبات كثيرة في وقت قصير. حاول مرة أخرى ${inMinutes}.`,
  documentNotFound: "أحد المستندات المحددة لم يعد متاحًا. أعد تحميل الصفحة واختر مرة أخرى.",
  notCandidate: "لا يمكن التقديم إلا من حساب مرشح نشط.",
  accountInactive: "يجري إغلاق حسابك، لذا لا يمكنك التقديم. ألغِ الإغلاق من الإعدادات لتتمكن من التقديم مجددًا.",
  goToSettings: "الانتقال إلى الإعدادات",
  directHiringBlocked:
    "التوظيف المباشر من بلدك إلى بلد هذه الوظيفة غير مسموح، لذا لا يمكنك التقديم مباشرة. يمكن لشريك استقدام مرخّص مساعدتك.",
  coverNoteTooLong: "رسالتك التعريفية طويلة جدًا. اختصرها وأرسلها مرة أخرى.",
  tooManyDocuments: "اخترت مستندات كثيرة جدًا. اختر عددًا أقل وأرسل مرة أخرى.",
  fault: (reference: string) => `التقديم غير متاح مؤقتًا. يُرجى المحاولة لاحقًا. المرجع: ${reference}.`,
  notFound: "تعذّر العثور على هذا الطلب.",
  notWithdrawable: "لم يعد بالإمكان سحب هذا الطلب. أعد تحميل الصفحة لمعرفة مرحلته.",
  notSavable: "لم يعد بالإمكان حفظ هذه الوظيفة.",
  onlyCandidatesSave: "يمكن للمرشحين فقط حفظ الوظائف.",
} satisfies Translation<typeof en>;

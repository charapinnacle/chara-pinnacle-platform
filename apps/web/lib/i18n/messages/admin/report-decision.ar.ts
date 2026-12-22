import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./report-decision";

export default {
  words: {
    in_review: { open: "وضع قيد المراجعة", title: "وضع البلاغ قيد المراجعة", confirm: "وضع قيد المراجعة", done: "البلاغ قيد المراجعة" },
    actioned: {
      open: "وضع علامة: تم اتخاذ إجراء",
      title: "وضع علامة على البلاغ: تم اتخاذ إجراء",
      confirm: "وضع علامة: تم اتخاذ إجراء",
      done: "تم وضع علامة على البلاغ: تم اتخاذ إجراء",
    },
    dismissed: { open: "رفض", title: "رفض البلاغ", confirm: "رفض البلاغ", done: "تم رفض البلاغ" },
    hide: { open: "إخفاء", title: "إخفاء", confirm: "إخفاء", done: "تم الإخفاء. تم اتخاذ إجراء بشأن البلاغ" },
    hide_in_effect: {
      open: "إخفاء (مخفي بالفعل)",
      title: "إغلاق البلاغ: مخفي بالفعل",
      confirm: "إغلاق مع اتخاذ إجراء",
      done: "تم اتخاذ إجراء بشأن البلاغ. كان العنصر مخفيًا بالفعل",
    },
    suspend_organization: {
      open: "تعليق المؤسسة",
      title: "تعليق المؤسسة",
      confirm: "تعليق المؤسسة",
      done: "تم تعليق المؤسسة. تم اتخاذ إجراء بشأن البلاغ",
    },
    suspend_in_effect: {
      open: "تعليق المؤسسة (معلّقة بالفعل)",
      title: "إغلاق البلاغ: معلّقة بالفعل",
      confirm: "إغلاق مع اتخاذ إجراء",
      done: "تم اتخاذ إجراء بشأن البلاغ. كانت المؤسسة معلّقة بالفعل",
    },
    dismiss: { open: "رفض", title: "رفض البلاغ", confirm: "رفض البلاغ", done: "تم رفض البلاغ" },
  },
  inReviewAudience: "يُحفظ هذا النص في سجل التدقيق، ولا يقرؤه المبلِّغ.",
  affectedAudience: "يُرسل هذا النص إلى مالك المؤسسة ومسؤوليها مع طريقة تقديم التظلم.",
  reporterReads: (reference: string) => `يقرؤه المبلِّغ مع النتيجة في بلاغاتي (${reference}).`,
  reporterVisitor: "ليس لدى المبلِّغ حساب، لذا يُحفظ النص في السجل.",
  reasonHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}.`,
  reason: "السبب",
  statementOfReasons: "بيان الأسباب",
  note: "ملاحظة",
  organisation: "المؤسسة",
  failure: "لم يُحفظ القرار",
  reported: {
    message: {
      intro: "لا يمكن قراءة الرسالة والرسائل العشر المحيطة بها إلا لمسؤول الثقة والأمان الذي وضع هذا البلاغ قيد المراجعة. يُسجَّل كل فتح.",
      button: "عرض الرسالة المبلَّغ عنها",
      heading: "الرسالة المبلَّغ عنها في محادثتها",
      marker: "الرسالة المبلَّغ عنها",
    },
    contact_request: {
      intro: "لا يمكن قراءة طلب التواصل إلا لمسؤول الثقة والأمان الذي وضع هذا البلاغ قيد المراجعة. يُسجَّل كل فتح.",
      button: "عرض طلب التواصل المبلَّغ عنه",
      heading: "طلب التواصل المبلَّغ عنه",
      marker: "طلب التواصل المبلَّغ عنه",
    },
  },
  openFailure: "تعذّر الفتح",
  candidate: "مرشح",
  formerMember: (organization: string) => `عضو سابق، ${organization}`,
  member: (name: string, organization: string) => `${name}، ${organization}`,
  memberOf: (organization: string) => `عضو في ${organization}`,
  fileFailure: "تعذّر فتح الملف",
  fileOpening: "جارٍ فتح الملف",
  open: "فتح",
} satisfies Translation<typeof en>;

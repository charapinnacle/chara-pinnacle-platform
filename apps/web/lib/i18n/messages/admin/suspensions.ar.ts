import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspensions";

export default {
  title: "التعليق وإعادة التفعيل",
  intro: "افتح مستخدمًا أو مؤسسة من البحث لتعليقه أو إعادة تفعيله. هذا هو السجل، الأحدث أولًا.",
  buttons: {
    user: { suspend: "تعليق المستخدم", reinstate: "إعادة تفعيل المستخدم" },
    organization: { suspend: "تعليق المؤسسة", reinstate: "إعادة تفعيل المؤسسة" },
  },
  done: {
    user: { suspended: "عُلّق الحساب", reinstated: "أُعيد تفعيل الحساب" },
    organization: { suspended: "عُلّقت المؤسسة", reinstated: "أُعيد تفعيل المؤسسة" },
  },
  notSaved: "لم يُحفظ التغيير",
  statement: "بيان الأسباب",
  suspendHint: "مطلوب، من 10 إلى 2000 حرف. يُبلَّغ الشخص بالأسباب عبر البريد الإلكتروني.",
  reinstateHint: "مطلوب، من 10 إلى 2000 حرف. تُرسَل الأسباب عبر البريد الإلكتروني.",
  empty: "لا توجد حالات تعليق أو إعادة تفعيل بعد",
  caption: "حالات التعليق وإعادة التفعيل، الأحدث أولًا",
  columns: ["الوقت", "الإجراء", "الهدف", "الأسباب"],
  actions: {
    account_suspended: "عُلّق الحساب",
    account_reinstated: "أُعيد تفعيل الحساب",
    organization_suspended: "عُلّقت المؤسسة",
    organization_reinstated: "أُعيد تفعيل المؤسسة",
  },
  older: "عرض الإدخالات الأقدم",
  already: {
    user: { suspended: "هذا الحساب معلّق بالفعل", active: "هذا الحساب نشط بالفعل" },
    organization: { suspended: "هذه المؤسسة معلّقة بالفعل", active: "هذه المؤسسة نشطة بالفعل" },
  },
  reasonLength: "اكتب سببًا من 10 إلى 2000 حرف.",
  staffAccount: "يحمل هذا الحساب دورًا في المنصة. يجب أن يلغي مسؤول المنصة الدور أولًا.",
} satisfies Translation<typeof en>;

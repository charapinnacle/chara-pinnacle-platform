import { type Translation } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { en } from "./invitation-team";

export default {
  title: "دعوة إلى الفريق",
  joinInvitation: (organization: string) => `دعوة للانضمام إلى ${organization}`,
  forEmail: (email: string, user: string) =>
    `هذه الدعوة موجهة إلى <strong>${email}</strong>. أنت مسجّل الدخول باسم <strong>${user}</strong>، لذا لا يمكنك قبولها.`,
  shareLink: (email: string) =>
    `إذا كنت أنت من أرسل هذه الدعوة، فشارك الرابط مع الشخص الموجهة إليه. وإذا كانت لك، فسجّل الخروج وافتحها مرة أخرى باستخدام <email>${email}</email>.`,
  logOutAndContinue: "تسجيل الخروج والمتابعة",
  backToDashboard: "العودة إلى لوحة التحكم",
  noLongerValid: "هذه الدعوة لم تعد صالحة. اطلب رابطًا جديدًا من الشخص الذي دعاك.",
  join: (organization: string) => `انضم إلى ${organization}`,
  invitedAs: (role: string, email: string, date: string) =>
    `أنت مدعو بدور: ${role}. أُرسلت الدعوة إلى ⁨${email}⁩ وهي صالحة حتى ${date}.`,
  roleInSentence: formsMessages("ar").memberRoles,
  createAccount: (account: string) => `إنشاء ${account}`,
  haveAccount: "لديّ حساب بالفعل",
} satisfies Translation<typeof en>;

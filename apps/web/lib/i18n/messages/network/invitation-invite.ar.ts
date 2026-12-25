import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-invite";

export default {
  usageUsed: (used: number, limit: number) => `الدعوات المستخدمة: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")}`,
  usageSent: (used: number) => `الدعوات المرسلة: ${formatCount(used, "ar")}`,
  selected: (count: number) => `المحدد: ${formatCount(count, "ar")}`,
  sentTo: (count: number, names: string) =>
    `${plural("ar", count, { one: "أُرسلت الدعوة", two: "أُرسلت الدعوتان", other: "أُرسلت الدعوات" })} إلى ${names}.`,
  alreadyInvited: (name: string, status: string) => `لدى ${name} دعوة إلى طلب الاحتياج هذا بالفعل: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) =>
    `أُرسلت الدعوة إلى ${partner} بشأن «${requirement}» (صاحب العمل: ${employer}).`,
  sentBy: (partner: string, employer: string) => `أُرسلت الدعوة إلى ${partner} (صاحب العمل: ${employer}).`,
  aPartner: "شريك",
  nobodyInvited: "لم تُرسل أي دعوة",
  inviteSelected: (count: number) => `دعوة المحددين (${formatCount(count, "ar")})`,
  makeRoom: "لم تُرسل أي دعوة. اختر عددًا أقل من الشركاء، أو اسحب دعوة لم يُقدَّم عليها عرض بعد لإفساح المجال.",
  invitePartner: (name: string) => `دعوة ${name}`,
  invite: "دعوة",
  inviteToRequirement: (name: string) => `دعوة ${name} إلى طلب احتياج`,
  invitedTo: "طلبات الاحتياج التي دُعي إليها هذا الشريك",
  alreadyEach: (name: string) => `لدى ${name} دعوة إلى كل طلبات الاحتياج المفتوحة لديك بالفعل.`,
  close: "إغلاق",
  notInvited: "لم تتم دعوة الشريك",
  alreadyHas: (name: string) => `لدى ${name} دعوة إلى طلب الاحتياج هذا بالفعل`,
  statusLine: (status: string) => `الحالة: ${status}.`,
  invitationSentTo: (name: string) => `أُرسلت الدعوة إلى ${name}`,
  wasNotInvited: (name: string) => `لم تتم دعوة ${name}.`,
  seesRequirement: (name: string) => `يرى ${name} طلب الاحتياج واسم صاحب العمل الذي يدعوه، ويمكنه القبول أو الرفض.`,
  openRequirementsOf: (employer: string) => `طلبات الاحتياج المفتوحة لدى ${employer}`,
  cancel: "إلغاء",
  sendInvitation: "إرسال الدعوة",
  errors: {
    chooseRequirement: "اختر طلب احتياج.",
    selectAtLeastOne: "اختر شريكًا واحدًا على الأقل لدعوته.",
    selectAtMost: (max: number) => `اختر ${max} شريكًا كحد أقصى في كل مرة.`,
  },
} satisfies Translation<typeof en>;

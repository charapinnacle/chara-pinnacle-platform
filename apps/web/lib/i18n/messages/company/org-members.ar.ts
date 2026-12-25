import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-members";

export default {
  title: "الفريق",
  teamMember: "عضو في الفريق",
  aTeamMember: "عضو في الفريق",
  notRequired: "غير مطلوب",
  enrolled: "مفعّل",
  notEnrolled: "غير مفعّل",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `طلب منك ${from} أن تصبح مالك ${organization}. إذا أكدت، فستصبح المالك ويصبح هو مسؤولًا. ينتهي هذا الطلب في ${date}.`,
  waitingFor: (name: string, date: string) => `بانتظار أن يؤكد ${name} توليه الملكية. ينتهي هذا الطلب في ${date}.`,
  onlyMemberTitle: "أنت العضو الوحيد",
  onlyMemberPartner: "ادعُ زملاءك ليحدّثوا معك ملف القوى العاملة والإعلانات والتراخيص.",
  onlyMemberEmployer: "ادعُ زملاءك ليعملوا معك على الوظائف الشاغرة والمتقدمين.",
  members: "الأعضاء",
  twoStep: "التحقق بخطوتين",
  showMore: "عرض المزيد من الأعضاء",
  backToFirst: "العودة إلى أول الأعضاء",
  invitations: "الدعوات",
  expired: "منتهية",
  pendingExpires: (date: string) => `قيد الانتظار، تنتهي في ${date}`,
  noLongerValid: "لم تعد صالحة، فقد غادر مرسلها أو تغيّر دوره",
  ownership: "الملكية",
  ownershipIntro: "يوجد دائمًا مالك واحد فقط. لنقل هذا الدور، اختر عضوًا يجب عليه بعد ذلك التأكيد.",
  teamInvitations: "دعوات الانضمام إلى الفرق",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `دعتك <strong>${organization}</strong> للانضمام إلى فريقها بصفة مسؤول. الدعوة صالحة حتى ${date}.`,
    member: (organization: string, date: string) =>
      `دعتك <strong>${organization}</strong> للانضمام إلى فريقها بصفة عضو. الدعوة صالحة حتى ${date}.`,
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-actions";

export default {
  organizationLimitReached: "لقد بلغت الحد الأقصى لعدد المؤسسات التي يمكن أن يملكها حساب واحد.",
  checkValue: "تحقق من هذه القيمة.",
  partnerTypeUnavailable: "التسجيل لشركات الاستقدام وشركات توريد العمالة غير متاح حاليًا.",
  legalNameLocked: "لا يمكن تغيير الاسم القانوني بعد بدء عملية دفع للشركة.",
  profileSuspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير ملفها.",
  imageNotArrived: "لم تصل الصورة. اخترها مرة أخرى.",
  companyPageReleaseOff: "لا يمكن تغيير صفحة الشركة حاليًا.",
  companyPageSuspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير صفحة الشركة الخاصة بها.",
  teamRefusals: {
    use_transfer_ownership: "لا يمكن تغيير المالك هنا. انقل الملكية بدلًا من ذلك.",
    cannot_remove_owner: "لا يمكن إزالة المالك. انقل الملكية أولًا.",
    not_a_member: "لم يعد هذا الشخص عضوًا في الفريق.",
    new_owner: "اختر عضوًا آخر في الفريق ليكون المالك الجديد.",
    no_pending_transfer: "لا يوجد نقل ملكية قيد الانتظار. ربما انتهت صلاحيته أو أُلغي.",
    organization_suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير فريقها.",
  },
  teamRateLimited: "لقد أرسلت دعوات كثيرة خلال الساعة الماضية. حاول مرة أخرى لاحقًا.",
  alreadyMember: "هذا الشخص عضو في الفريق بالفعل.",
  emailUnconfirmed: "أكّد بريدك الإلكتروني أولًا، ثم افتح رابط الدعوة مرة أخرى.",
  alreadyInTeam: "أنت عضو في هذا الفريق بالفعل.",
  invitationInvalid: "هذه الدعوة غير صالحة لحسابك. ربما انتهت صلاحيتها أو استُبدلت أو أُرسلت إلى بريد إلكتروني آخر.",
} satisfies Translation<typeof en>;

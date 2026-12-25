import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-present";

export default {
  contexts: {
    application: "طلب توظيف",
    candidate_submission: "ترشيح",
    requirement_invitation: "دعوة",
    partner_response: "عرض",
    contact_request: "طلب تواصل",
    inquiry: "استفسار",
    partner_inquiry: "استفسار شريك",
  },
  contextLinks: {
    application: "فتح طلب التوظيف",
    candidate_submission: "فتح الترشيح",
    requirement_invitation: "فتح طلب الاحتياج",
    partner_response: "فتح العرض",
    contact_request: "فتح طلب التواصل",
    inquiry: "فتح الاستفسار",
    partner_inquiry: "فتح الاستفسار",
  },
  openInvitation: "فتح الدعوة",
  readOnly: {
    closedTitle: "هذه المحادثة مغلقة أمام الرسائل الجديدة",
    blockedByMeTitle: "لقد حظرت هذه المحادثة",
    blockedByMeNext: "لا يمكن لأي طرف إرسال رسائل حتى تلغي الحظر. يبقى السجل هنا.",
    blockedNext: "أغلقها أحد المشاركين. لا يزال بإمكانك قراءة السجل.",
    suspendedTitle: "لا رسائل جديدة ما دامت إحدى المؤسسات في هذه المحادثة معلّقة",
    suspendedNext: "يمكن إرسال الرسائل مجددًا بعد إعادة تفعيل المؤسسة. يبقى السجل هنا.",
    workerClosedNext: "لقد انسحبت من هذا أو أغلقت حسابك. قدّم مجددًا للتواصل مع صاحب العمل. يبقى السجل هنا.",
    organizationClosedNext: "انسحب المرشح أو أغلق حسابه. لا يزال بإمكانك قراءة السجل.",
  },
  you: "أنت",
  deletedUser: "مستخدم محذوف",
  formerMember: "عضو سابق",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-thread";

export default {
  block: {
    blockFailed: "لم تُحظر المحادثة",
    unblockFailed: "لم يُلغَ حظر المحادثة",
    unblocked: "أُلغي حظر المحادثة",
    unblock: "إلغاء حظر المحادثة",
    block: "حظر المحادثة",
    title: "حظر هذه المحادثة؟",
    body: (counterpart: string) =>
      `لن تتمكن أنت ولا ${counterpart} من إرسال رسائل هنا حتى تلغي الحظر. يبقى السجل مقروءًا للطرفين، ولن يُبلَّغ ${counterpart} بمن حظر المحادثة. للإبلاغ عن رسالة، استخدم «إبلاغ» بجانبها.`,
    cancel: "إلغاء",
    blocked: "حُظرت المحادثة",
  },
  thread: {
    earlierFailed: "تعذّر تحميل الرسائل السابقة",
    heading: "الرسائل",
    showEarlier: "عرض الرسائل السابقة",
    log: (counterpart: string) => `الرسائل مع ${counterpart}`,
    empty: "لا توجد رسائل بعد. اكتب أول رسالة أدناه.",
    hiddenTitle: "أخفاها فريق الإشراف.",
    hiddenBody: "لم يعد الطرف الآخر يرى هذه الرسالة.",
    seeReasons: "اطّلع على الأسباب وطريقة تقديم التظلم",
    report: "إبلاغ",
    reportMessage: (sender: string, time: string) => `الإبلاغ عن رسالة ${sender}، ${time}`,
  },
  list: {
    label: "المحادثات",
    closed: "مغلقة أمام الرسائل الجديدة",
    nameWithUnread: (name: string, unread: number) => `${name}، ${unread} غير مقروءة`,
    unread: (unread: number) => `${unread} غير مقروءة`,
  },
  button: {
    openFailed: "تعذّر فتح المحادثة",
    message: "مراسلة",
    messageTo: (recipient: string) => `مراسلة ${recipient}`,
  },
  composer: {
    failure: "لم تُرسل الرسالة",
    form: "اكتب رسالة",
    label: (recipient: string) => `رسالة إلى ${recipient}`,
    keys: "يبدأ Enter سطرًا جديدًا، ويرسل Ctrl+Enter الرسالة.",
    askOwner: "اطلب من المالك أو أحد المسؤولين ترقية الباقة.",
    noFiles: "لا يمكن إرسال الملفات في الرسائل. تتم مشاركة المستندات عبر CHARA Passport.",
    send: "إرسال",
  },
} satisfies Translation<typeof en>;

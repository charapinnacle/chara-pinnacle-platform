import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./account-closure";

export default {
  couldNotRequest: "تعذّر طلب الحذف",
  couldNotCancel: "تعذّر إلغاء الحذف",
  requested: (requestedOn: string, erasesOn: string) => `طُلب الحذف في ${requestedOn}. ستُمحى بياناتك في ${erasesOn}.`,
  inProgress: "انتهت مهلة الإلغاء والمحو جارٍ الآن.",
  cancelled: "تم إلغاء الحذف",
  cancelDeletion: "إلغاء الحذف",
  deleteAccount: "حذف الحساب",
  confirmTitle: "هل تريد حذف حسابك؟",
  confirmBody: (days: number) =>
    `سيُمحى ملفك ومستنداتك بعد ${plural("ar", days, {
      zero: `${days} يوم`,
      one: "يوم واحد",
      two: "يومين",
      few: `${days} أيام`,
      many: `${days} يومًا`,
      other: `${days} يوم`,
    })}. تبقى طلبات التوظيف الخاصة بك لدى أصحاب العمل، ولكن دون اسمك. يمكنك الإلغاء في أي وقت حتى ذلك الحين.`,
  cancel: "إلغاء",
  requestedToast: "تم طلب الحذف",
  requestDeletion: "طلب الحذف",
  coolingOffEnded: "انتهت مهلة الإلغاء. يجري محو حسابك.",
  rateLimited: "لقد أرسلت طلبات كثيرة جدًا اليوم. حاول مرة أخرى غدًا.",
  platformStaff: "لحسابك دور على المنصة. اطلب من مسؤول إزالته أولًا.",
} satisfies Translation<typeof en>;

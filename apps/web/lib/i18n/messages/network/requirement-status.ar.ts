import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-status";

export default {
  failure: "لم يتغير طلب الاحتياج",
  heading: "إجراءات الحالة",
  buttons: { publish: "نشر", reopen: "إعادة فتح", pause: "إيقاف مؤقت", close: "إغلاق", fill: "تحديد كمكتمل" },
  extendBy: (days: number) =>
    `تمديد ${plural("ar", days, {
      zero: `${formatCount(days, "ar")} يوم`,
      one: "يومًا واحدًا",
      two: "يومين",
      few: `${formatCount(days, "ar")} أيام`,
      many: `${formatCount(days, "ar")} يومًا`,
      other: `${formatCount(days, "ar")} يوم`,
    })}`,
  done: {
    reopened: "أصبح طلب الاحتياج مفتوحًا مجددًا",
    paused: "تم إيقاف طلب الاحتياج مؤقتًا",
    extended: "تم تأجيل تاريخ الإغلاق",
    filled: "تم تحديد طلب الاحتياج كمكتمل",
    published: "تم نشر طلب الاحتياج",
    closed: "تم إغلاق طلب الاحتياج",
  },
  notOpened: "لم يُفتح طلب الاحتياج هذا.",
  notOpenedMakeRoom: "لم يُفتح طلب الاحتياج هذا. أوقف طلب احتياج مفتوحًا مؤقتًا أو أغلقه لإفساح المجال.",
  notOpenedFeature: "لم يُفتح طلب الاحتياج هذا. عدّله للإبقاء على دولة وجهة واحدة، أو <link>رقِّ باقتك</link>.",
  cancel: "إلغاء",
  publishTitle: "نشر طلب الاحتياج هذا",
  closeTitle: "إغلاق طلب الاحتياج هذا",
  fillTitle: "تحديد طلب الاحتياج هذا كمكتمل؟",
  fillBody: "هذا إجراء نهائي. لا يمكن إعادة فتح طلب الاحتياج المكتمل أو تغييره مجددًا، ولن يتمكن الشركاء من تقديم عروض عليه.",
  publishFailure: "لم يُنشر طلب الاحتياج",
  whoCanSeeIt: "من يمكنه رؤيته؟",
  visibility: { private: "الشركاء الذين أدعوهم فقط", job_order_marketplace: "سوق طلبات العمالة" },
  visibilityDescriptions: {
    private: "لا يراه إلا شركات الاستقدام وشركات توريد العمالة التي تدعوها.",
    job_order_marketplace: "يراه الشركاء المدرجون الذين يخدمون الدولة والمهن كطلب عمالة ويمكنهم تقديم عروضهم.",
  },
  showIdentity: "إظهار اسم شركتنا",
  showIdentityMeta: "عند الإيقاف: يرى الشركاء قطاعك والدولة فقط، إلى أن تدعوهم أو تضعهم في القائمة المختصرة.",
  closesOn: (date: string, days: number) =>
    `عند نشره اليوم، يُغلق في ${date} ما لم تمدده بمقدار ${days} ${plural("ar", days, { few: "أيام", many: "يومًا", other: "يوم" })} في كل مرة.`,
  publishSubmit: "نشر طلب الاحتياج",
  closeFailure: "لم يُغلق طلب الاحتياج",
  closeBody: "لا يمكن إعادة فتح طلب الاحتياج المغلق. لن يتمكن الشركاء من تقديم عروض، وما أرسلوه يبقى متاحًا للقراءة.",
  closeLegend: "لماذا تغلقه؟",
  reasons: {
    filled: { label: "مكتمل", description: "وجدت العمال. هذا إجراء نهائي." },
    cancelled: { label: "ملغى", description: "لم تعد بحاجة إلى العمال. هذا إجراء نهائي." },
  },
  closeSubmit: "إغلاق طلب الاحتياج",
  chooseVisibility: "اختر من يمكنه رؤية طلب الاحتياج هذا.",
  chooseCloseReason: "اختر سبب إغلاق طلب الاحتياج هذا.",
} satisfies Translation<typeof en>;

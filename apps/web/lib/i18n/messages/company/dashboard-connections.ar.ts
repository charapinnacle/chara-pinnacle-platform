import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-connections";

export default {
  matching: {
    fewerThan: {
      employer: (count: number) => `عدد العمال المطابقين لمتطلباتك أقل من ${formatCount(count, "ar")}.`,
      partner: (count: number) => `عدد العمال المطابقين للمهن والدول التي تخدمها أقل من ${formatCount(count, "ar")}.`,
    },
    none: {
      employer: "لا يوجد بعد عامل ظاهر يطابق متطلباتك ووظائفك المفتوحة. جرّب عوامل تصفية أخرى في البحث عن عمال.",
      partner: "لا يوجد بعد عامل ظاهر يطابق المهن والدول التي تخدمها. جرّب عوامل تصفية أخرى في البحث عن عمال.",
    },
    count: {
      employer: (count: number) => `عدد العمال الذين اختاروا الظهور ويطابقون متطلباتك: ${formatCount(count, "ar")}.`,
      partner: (count: number) => `عدد العمال الذين اختاروا الظهور ويطابقون المهن والدول التي تخدمها: ${formatCount(count, "ar")}.`,
    },
  },
  unavailable: {
    feature_not_in_plan: "البحث عن عمال متاح في الباقات المدفوعة.",
    not_listed: "يُتاح البحث عن عمال بعد الموافقة على شركتك وإدراجها.",
    profile_hidden: "البحث عن عمال مغلق ما دام فريقنا يخفي ملفك.",
    organization_suspended: "البحث عن عمال مغلق ما دامت مؤسستك معلّقة.",
  },
  matchingWorkers: "العمال المطابقون",
  upgradeYourPlan: "رقِّ باقتك",
  askOwnerToUpgrade: "اطلب من مالك شركتك أو أحد مسؤوليها ترقية الباقة.",
  visibleWorkersWhoMatch: "العمال الظاهرون المطابقون",
  findWorkers: "ابحث عن عمال",
  unreadMessages: "الرسائل غير المقروءة",
  ownersReadAfterCheck: "يقرأ المالكون والمسؤولون رسائل الشركة بعد التحقق بخطوتين.",
  noUnread: "لا توجد رسائل غير مقروءة. تبدأ المحادثات من الطلبات والدعوات والعروض والاستفسارات.",
  openMessages: "افتح رسائلك",
  readUnreadOne: "اقرأ الرسالة غير المقروءة",
  readUnreadMany: "اقرأ الرسائل غير المقروءة",
  inquiriesAndRequests: "الاستفسارات وطلبات العمالة",
  sendInquiry: "أرسل استفسارًا أو اطلب عمالة من الملف التعريفي لأحد الشركاء.",
  findPartners: "ابحث عن شركاء",
  waitingForPartner: "بانتظار رد الشريك",
  answeredByPartner: "ردّ عليها الشريك",
  readPartnersAnswers: "اقرأ ردود الشركاء",
  seeConversations: "اعرض محادثاتك",
} satisfies Translation<typeof en>;

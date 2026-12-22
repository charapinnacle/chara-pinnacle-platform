import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notifications";

export default {
  title: "الإشعارات",
  description: "تحديثات عن حسابك وعملك على المنصة، الأحدث أولًا.",
  settingsLink: "إعدادات الإشعارات",
  undeliverableTitle: "تعذّر توصيل البريد الإلكتروني إلى عنوانك",
  undeliverableBody: "تحقق من صحة عنوان بريدك الإلكتروني. إلى أن يتغير، تظهر الإشعارات هنا فقط.",
  loadError: "تعذّر تحميل إشعاراتك",
  notMarked: "لم يتم تعليم الإشعارات كمقروءة",
  markedRead: "تم التعليم كمقروء",
  allMarkedRead: "تم تعليم كل الإشعارات كمقروءة",
  noMoreOnPage: "لا توجد إشعارات أخرى في هذه الصفحة",
  backToFirst: "العودة إلى الصفحة الأولى",
  empty: "لا توجد إشعارات بعد",
  emptyDescription: "تظهر هنا التحديثات عن حسابك وعملك على المنصة.",
  unreadOnPage: (count: number) => `غير المقروءة في هذه الصفحة: ${formatCount(count, "ar")}`,
  allRead: "كل ما في هذه الصفحة مقروء",
  markAllRead: "تعليم الكل كمقروء",
  older: "إشعارات أقدم",
  unread: "غير مقروء: ",
  markRead: "تعليم كمقروء",
} satisfies Translation<typeof en>;

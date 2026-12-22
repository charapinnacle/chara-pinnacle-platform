import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-status";

export default {
  notChanged: "لم تتغير الحالة",
  allowanceUsed: (planName: string, limit: number) => `الوظائف المجانية المنشورة في باقتك ${planName}: ${limit} من ${limit}.`,
  openInUse: (planName: string, used: number, limit: number) => `الوظائف المفتوحة في باقتك ${planName}: ${used} من ${limit}.`,
  notOpened: "لم تُفتح هذه الوظيفة.",
  makeRoom: "أوقف وظيفة أخرى مؤقتًا أو أغلقها لإفساح المجال، أو <link>قم بترقية باقتك</link>.",
  upgrade: "قم بترقية باقتك",
  stagesUnchanged: "لا تتغير مراحلهم. <link>راجع المتقدمين لهذه الوظيفة</link> لتُبلغ كلًا منهم بالقرار النهائي.",
  cancel: "إلغاء",
  listNotLoaded: "تعذّر تحميل الوظائف",
} satisfies Translation<typeof en>;

import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./site";

export default {
  description: `تربط ${BRAND_NAME} بين العمال وأصحاب العمل وشركات الاستقدام وشركات توريد العمالة.`,
  skipToContent: "الانتقال إلى المحتوى الرئيسي",
  cityNamesCredit: "أسماء المدن من <link>GeoNames</link>، بترخيص CC BY 4.0",
  language: "اللغة",
  somethingWentWrong: "حدث خطأ ما",
  pageNotLoaded: "تعذّر تحميل هذه الصفحة",
  pageNotFound: "الصفحة غير موجودة",
  backToHome: "العودة إلى الصفحة الرئيسية",
  goToHome: "الذهاب إلى الصفحة الرئيسية",
  nothingChanged: "لم يتغير شيء. حاول مرة أخرى بعد قليل.",
  tryAgain: "حاول مرة أخرى",
  checkConnection: "تحقق من اتصالك وحاول مرة أخرى.",
  notification: "إشعار",
  dismissNotification: "إغلاق الإشعار",
  loading: "جارٍ التحميل",
} satisfies Translation<typeof en>;

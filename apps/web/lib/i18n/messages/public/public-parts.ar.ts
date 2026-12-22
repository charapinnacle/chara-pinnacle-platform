import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./public-parts";

const B = BRAND_NAME;

export default {
  noImmigrationAdvice: `لا تقدّم ${B} أي استشارات بشأن الهجرة أو التأشيرات أو الشؤون القانونية.`,
  readDisclaimer: "اقرأ إخلاء المسؤولية",
  recommended: "موصى بها",
  perExclVat: (per: string) => `${per} غير شامل ضريبة القيمة المضافة`,
  priceOnRequest: "السعر عند الطلب",
  detailsBeingCompleted: "يجري استكمال هذه البيانات.",
  settings: {
    legalEntity: "الكيان القانوني",
    address: "العنوان",
    registrationNumber: "رقم التسجيل",
    vatId: "الرقم الضريبي",
    email: "البريد الإلكتروني",
    privacyContact: "جهة الاتصال بشأن الخصوصية",
    dataProtectionContact: "جهة الاتصال بشأن حماية البيانات",
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-moderation";

export default {
  availabilityListings: "قوائم العمالة المتاحة",
  noListings: "ليس لدى هذا الشريك قوائم عمالة متاحة.",
  listingsCaption: "قوائم العمالة المتاحة، بما فيها القديمة",
  listingColumns: { occupation: "المهنة", sourceCountry: "بلد المصدر", workers: "العمال", confirmed: "تاريخ التأكيد" },
  workers: (available: string, monthly: string, from: string) => `${available} متاح، ${monthly} شهريًا، اعتبارًا من ${from}`,
  stale: "قديمة",
  decisions: "القرارات بشأن هذا الشريك",
  noDecisions: "لم يُتخذ أي قرار بشأن هذا الشريك.",
  decisionsCaption: "القرارات بشأن هذا الشريك، الأحدث أولًا",
  decisionColumns: { time: "الوقت", decision: "القرار", reasons: "بيان الأسباب", report: "البلاغ" },
  history: {
    content_hidden: "تم إخفاء ملف الشريك",
    content_unhidden: "تم إظهار ملف الشريك مجددًا",
    organization_suspended: "تم تعليق المؤسسة",
    organization_reinstated: "تمت إعادة تفعيل المؤسسة",
  },
  ownFinding: "بمبادرة من الفريق",
} satisfies Translation<typeof en>;

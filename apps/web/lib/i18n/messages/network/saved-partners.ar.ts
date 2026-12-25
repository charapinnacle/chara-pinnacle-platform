import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved-partners";

export default {
  title: "الشركاء المحفوظون",
  description: "شركات الاستقدام وشركات توريد العمالة التي حفظها فريقك، الأحدث أولًا. لا يرى الشركاء أبدًا من حفظهم.",
  emptyTitle: "لا يوجد شركاء محفوظون بعد",
  emptyDescription: "احفظ الشركاء من ملفاتهم لتجدهم هنا.",
  findRecruitmentPartners: "ابحث عن شركاء الاستقدام",
  loadError: "تعذّر تحميل شركائك المحفوظين",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-labels";

export default {
  status: { draft: "مسودة", open: "مفتوح", paused: "متوقف مؤقتًا", closed: "مغلق", filled: "مكتمل" },
  statusNotices: {
    draft: "مسودة - غير ظاهر للشركاء",
    open: "مفتوح - يمكن للشركاء تقديم عروضهم",
    paused: "متوقف مؤقتًا - لا يمكن للشركاء تقديم عروض",
    closed: "مغلق - نهائي",
    filled: "مكتمل - نهائي",
  },
  closeReasons: {
    filled: (date: string) => `تم تحديده كمكتمل في <time>${date}</time>.`,
    cancelled: (date: string) => `أغلقته شركتك في <time>${date}</time>.`,
    expired: (date: string) => `أُغلق تلقائيًا عند انقضاء تاريخ إغلاقه في <time>${date}</time>.`,
  },
  partnerNeeds: {
    none: "لا، لا نحتاج إلى شركاء",
    recruitment: "نعم، شركات استقدام",
    staffing: "نعم، شركات توريد عمالة",
    both: "نعم، شركات استقدام وشركات توريد عمالة",
  },
  workers: (count: number) =>
    plural("ar", count, {
      zero: `${formatCount(count, "ar")} عامل`,
      one: "عامل واحد",
      two: "عاملان",
      few: `${formatCount(count, "ar")} عمال`,
      many: `${formatCount(count, "ar")} عاملًا`,
      other: `${formatCount(count, "ar")} عامل`,
    }),
  months: (count: number) =>
    plural("ar", count, {
      zero: `${formatCount(count, "ar")} شهر`,
      one: "شهر واحد",
      two: "شهران",
      few: `${formatCount(count, "ar")} أشهر`,
      many: `${formatCount(count, "ar")} شهرًا`,
      other: `${formatCount(count, "ar")} شهر`,
    }),
  years: (count: number) =>
    plural("ar", count, {
      zero: `${formatCount(count, "ar")} سنة`,
      one: "سنة واحدة",
      two: "سنتان",
      few: `${formatCount(count, "ar")} سنوات`,
      many: `${formatCount(count, "ar")} سنة`,
      other: `${formatCount(count, "ar")} سنة`,
    }),
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-load-errors";

export default {
  analytics: "تعذّر تحميل تحليلاتك",
  boosts: "تعذّر تحميل الترويجات",
  matches: "تعذّر تحميل التطابقات",
} satisfies Translation<typeof en>;

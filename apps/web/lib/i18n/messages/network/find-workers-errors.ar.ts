import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-errors";

export default {
  workers: "تعذّر تحميل العمال",
  employers: "تعذّر تحميل أصحاب العمل",
  page: "تعذّر تحميل الصفحة",
} satisfies Translation<typeof en>;

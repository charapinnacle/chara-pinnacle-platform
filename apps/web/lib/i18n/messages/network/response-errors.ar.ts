import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-errors";

export default {
  myResponses: "تعذّر تحميل عروضك",
  response: "تعذّر تحميل العرض",
  responses: "تعذّر تحميل العروض",
  compared: "تعذّرت مقارنة العروض",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-details";

export default {
  typeBasedIn: (type: string, country: string) => `${type}، مقرها في ${country}`,
  serves: (countries: string) => `تخدم: ${countries}`,
  listSeparator: "، ",
  followNews: {
    employer: "تصلك أخبار وظائفها الجديدة، مرة واحدة في اليوم على الأكثر.",
    partner: "يبقى ملفها في متناولك هنا.",
  },
  followers: (count: number) => `المتابعون: ${formatCount(count, "ar")}`,
  followersFewerThan: (count: number) => `المتابعون: أقل من ${formatCount(count, "ar")}`,
} satisfies Translation<typeof en>;

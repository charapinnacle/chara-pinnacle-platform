import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./share-links";

export default {
  copyLink: "نسخ الرابط",
  linkCopied: "تم نسخ الرابط",
  couldNotCopy: "تعذّر نسخ الرابط",
  copyFromAddressBar: "انسخه من شريط العنوان بدلًا من ذلك.",
} satisfies Translation<typeof en>;

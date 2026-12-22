import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./share-links";

export default {
  copyLink: "Kopiuj link",
  linkCopied: "Link skopiowany",
  couldNotCopy: "Nie udało się skopiować linku",
  copyFromAddressBar: "Skopiuj go z paska adresu.",
} satisfies Translation<typeof en>;

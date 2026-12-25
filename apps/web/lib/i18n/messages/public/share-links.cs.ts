import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./share-links";

export default {
  copyLink: "Kopírovat odkaz",
  linkCopied: "Odkaz zkopírován",
  couldNotCopy: "Odkaz se nepodařilo zkopírovat",
  copyFromAddressBar: "Zkopírujte ho z adresního řádku.",
} satisfies Translation<typeof en>;

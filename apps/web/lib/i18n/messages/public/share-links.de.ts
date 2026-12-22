import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./share-links";

export default {
  copyLink: "Link kopieren",
  linkCopied: "Link kopiert",
  couldNotCopy: "Der Link konnte nicht kopiert werden",
  copyFromAddressBar: "Kopieren Sie ihn stattdessen aus der Adressleiste.",
} satisfies Translation<typeof en>;

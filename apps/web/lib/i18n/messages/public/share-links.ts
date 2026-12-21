import { defineMessages } from "@/lib/i18n/messages";

// The copy-link button of a vacancy and a partner profile, a Client Component: a module of its own, so it ships only these.
export const shareLinksMessages = defineMessages({
  en: {
    copyLink: "Copy link",
    linkCopied: "Link copied",
    couldNotCopy: "Could not copy the link",
    copyFromAddressBar: "Copy it from the address bar instead.",
  },
  lt: {
    copyLink: "Kopijuoti nuorodą",
    linkCopied: "Nuoroda nukopijuota",
    couldNotCopy: "Nepavyko nukopijuoti nuorodos",
    copyFromAddressBar: "Nukopijuokite ją iš adreso juostos.",
  },
  ar: {
    copyLink: "نسخ الرابط",
    linkCopied: "تم نسخ الرابط",
    couldNotCopy: "تعذّر نسخ الرابط",
    copyFromAddressBar: "انسخه من شريط العنوان بدلًا من ذلك.",
  },
  pl: {
    copyLink: "Kopiuj link",
    linkCopied: "Link skopiowany",
    couldNotCopy: "Nie udało się skopiować linku",
    copyFromAddressBar: "Skopiuj go z paska adresu.",
  },
  cs: {
    copyLink: "Kopírovat odkaz",
    linkCopied: "Odkaz zkopírován",
    couldNotCopy: "Odkaz se nepodařilo zkopírovat",
    copyFromAddressBar: "Zkopírujte ho z adresního řádku.",
  },
  de: {
    copyLink: "Link kopieren",
    linkCopied: "Link kopiert",
    couldNotCopy: "Der Link konnte nicht kopiert werden",
    copyFromAddressBar: "Kopieren Sie ihn stattdessen aus der Adressleiste.",
  },
});

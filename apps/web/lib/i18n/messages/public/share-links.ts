import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/share-links.lt";
import ar from "#translations/public/share-links.ar";
import pl from "#translations/public/share-links.pl";
import cs from "#translations/public/share-links.cs";
import de from "#translations/public/share-links.de";

// The copy-link button of a vacancy and a partner profile, a Client Component: a module of its own, so it ships only these.
export const en = {
  copyLink: "Copy link",
  linkCopied: "Link copied",
  couldNotCopy: "Could not copy the link",
  copyFromAddressBar: "Copy it from the address bar instead.",
};

export const shareLinksMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./share-links.lt"),
  ar: () => import("./share-links.ar"),
  pl: () => import("./share-links.pl"),
  cs: () => import("./share-links.cs"),
  de: () => import("./share-links.de"),
});

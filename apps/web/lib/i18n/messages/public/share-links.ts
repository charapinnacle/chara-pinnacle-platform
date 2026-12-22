import { defineMessages } from "@/lib/i18n/messages";

// The copy-link button of a vacancy and a partner profile, a Client Component: a module of its own, so it ships only these.
export const en = {
  copyLink: "Copy link",
  linkCopied: "Link copied",
  couldNotCopy: "Could not copy the link",
  copyFromAddressBar: "Copy it from the address bar instead.",
};

export const shareLinksMessages = await defineMessages(en, {
  lt: () => import("./share-links.lt"),
  ar: () => import("./share-links.ar"),
  pl: () => import("./share-links.pl"),
  cs: () => import("./share-links.cs"),
  de: () => import("./share-links.de"),
});

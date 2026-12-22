import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/worker/documents-labels.lt";
import ar from "#translations/worker/documents-labels.ar";
import pl from "#translations/worker/documents-labels.pl";
import cs from "#translations/worker/documents-labels.cs";
import de from "#translations/worker/documents-labels.de";

// What a document's row says of it: its type, how soon it expires, the state of its virus check and, before a deletion, in
// how many applications it is shared. The passport, the dashboard and the employer's view of shared documents use them.
export const en = {
  types: { cv: "CV", certificate: "Certificate" },
  expired: "Expired",
  expiresToday: "Expires today",
  expiresInDays: (days: number) => plural("en", days, { one: `Expires in ${days} day`, other: `Expires in ${days} days` }),
  ready: "Ready",
  rejected: "File rejected: not a valid PDF, JPG or PNG, or it failed the virus check",
  checking: "Checking the file",
  notFinished: "Upload not finished",
  shareUnknown:
    "We could not check whether this document is shared. If it is, deleting it ends the employers' access to all documents shared with it.",
  sharedWith: (count: number) =>
    plural("en", count, {
      one: `This document is shared with ${count} application. Deleting it ends the employers' access to all documents shared in it.`,
      other: `This document is shared with ${count} applications. Deleting it ends the employers' access to all documents shared in them.`,
    }),
};

export const documentLabelMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./documents-labels.lt"),
  ar: () => import("./documents-labels.ar"),
  pl: () => import("./documents-labels.pl"),
  cs: () => import("./documents-labels.cs"),
  de: () => import("./documents-labels.de"),
});

import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/legal.lt";
import ar from "#translations/public/legal.ar";
import pl from "#translations/public/legal.pl";
import cs from "#translations/public/legal.cs";
import de from "#translations/public/legal.de";

// The frame of the legal pages: the index, a document and the ranking page. The documents themselves, their titles and
// their change summaries stay English; in another language each page says so.
export const en = {
  indexLead: "The current version of every document, with the date it was published.",
  indexEnglishOnly: "The legal documents are available in English only. The English text is binding.",
  cityNamesCredit: "City names from <link>GeoNames</link>, CC BY 4.0",
  documentEnglishOnly: "This document is available in English only. The English text is binding.",
  rankingEnglishOnly: "This page is available in English only.",
  versionPublished: (version: number, date: string) => `Version ${version} · Published ${date}`,
  versionDate: (version: number, date: string) => `Version ${version} · ${date}`,
  onThisPage: "On this page",
  whatChanged: "What changed:",
  privacyContacts: "Contacts for questions about your data",
  changeLog: "Change log",
  olderVersions: "Older versions are available on request.",
};

export const legalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./legal.lt"),
  ar: () => import("./legal.ar"),
  pl: () => import("./legal.pl"),
  cs: () => import("./legal.cs"),
  de: () => import("./legal.de"),
});

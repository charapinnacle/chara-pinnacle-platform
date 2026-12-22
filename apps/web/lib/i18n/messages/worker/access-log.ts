import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/access-log.lt";
import ar from "#translations/worker/access-log.ar";
import pl from "#translations/worker/access-log.pl";
import cs from "#translations/worker/access-log.cs";
import de from "#translations/worker/access-log.de";

// The access log of the CHARA Passport: which organisation opened which document, when and why.
export const en = {
  couldNotLoad: "Could not load the access log",
  notLoaded: "Your access log could not be loaded",
  retry: "Retry",
  previousPage: "Previous page",
  nextPage: "Next page",
  page: (page: number) => `Page ${page}`,
  emptyTitle: "No organisation has opened your documents yet",
  emptyDescription: "When an organisation opens a document you shared with an application, it is listed here.",
  formerOrganisation: "A former organisation",
  deletedDocument: "Deleted document",
  fullProfile: "Your full profile",
  purposes: {
    application_review: "Application review",
    submission_review: "Candidate submission",
    full_profile: "Full profile in Find Workers",
    full_profile_view: "Full profile in Find Workers",
  },
  caption: "Openings of your documents by organisations, newest first",
  columns: { organisation: "Organisation", document: "Document", dateTime: "Date and time", purpose: "Purpose" },
  report: "Report",
  reportSuspicious: "Report suspicious access",
  reportTarget: (document: string, organisation: string) => `to ${document} by ${organisation}`,
};

export const accessLogMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./access-log.lt"),
  ar: () => import("./access-log.ar"),
  pl: () => import("./access-log.pl"),
  cs: () => import("./access-log.cs"),
  de: () => import("./access-log.de"),
});

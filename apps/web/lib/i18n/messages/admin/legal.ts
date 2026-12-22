import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/legal.lt";
import ar from "#translations/admin/legal.ar";
import pl from "#translations/admin/legal.pl";
import cs from "#translations/admin/legal.cs";
import de from "#translations/admin/legal.de";

// The legal documents page of the admin console, its export and publishing form, and the dashboard card. The titles and
// texts of the documents are data in English; only the console's words around them are translated.
export const en = {
  title: "Legal documents",
  filter: "Filter legal documents",
  documents: "Documents",
  applyFilter: "Apply filter",
  groups: { all: "All documents", partner: "Partner network" },
  currentTitle: "Current versions",
  currentDescription: "Version 0 is the draft placeholder until the first approved text is published.",
  caption: "Current versions of the legal documents",
  columns: ["Document", "Title", "Version", "Status", "Published", "On the current version", "New version"],
  draft: "Draft",
  approved: "Approved",
  published: "Published",
  notInSignUp: "Not in a sign-up list",
  publish: (slug: string) => `Publish<sr> a new version of ${slug}</sr>`,
  publishTitle: "Publish a new version",
  publishDescription:
    "The new version is public at once. Everyone who accepted the document gets an email; a new version of a contract is also accepted again at the next sign-in, the Privacy Policy is only notified.",
  audiences: {
    worker: "Workers",
    company: "Employers",
    recruitment_company: "Recruitment companies",
    staffing_company: "Staffing companies",
    "org:recruitment_company": "Recruitment company organisations",
    "org:staffing_company": "Staffing company organisations",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "en")} of ${formatCount(total, "en")}`,
  exportAll: "Export all versions",
  exportFailed: "The export failed",
  exported: "The export was downloaded",
  form: {
    failure: "The document was not published",
    publishedVersion: (version: number) => `Published version ${version}`,
    document: (slug: string) => `Document ${slug}`,
    slug: "Document name",
    slugHint: "Lower-case letters, digits and hyphens, for example privacy-policy. A new name starts at version 1.",
    title: "Title",
    body: "Text of the document",
    changeSummary: "Change summary",
    changeSummaryHint:
      "Required, 10 to 1000 characters. Everyone who accepted the document is emailed this. Contracts must be accepted again at the next sign-in; the Privacy Policy is only notified.",
    isDraft:
      "This text is a draft: legal counsel has not approved it yet. The page shows a draft banner. A draft becomes the current version at once and asks everyone who accepted the document to accept it again, so publish drafts only for documents nobody has accepted yet.",
    submit: "Publish new version",
  },
  overview: {
    manage: "Manage legal documents",
    version: (version: number) => `Version ${version}`,
  },
};

export const legalAdminMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./legal.lt"),
  ar: () => import("./legal.ar"),
  pl: () => import("./legal.pl"),
  cs: () => import("./legal.cs"),
  de: () => import("./legal.de"),
});

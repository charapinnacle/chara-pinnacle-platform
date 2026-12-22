import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The employer's way to the submitted candidates: the filter and the pages of the pipeline on the applicants page, and the
// section of a requirement that counts its submitted candidates by partner.
export const en = {
  emptyTitle: "No candidates have been submitted yet",
  emptyDescription: "Candidates proposed by the partners you selected appear here once each candidate approves the submission.",
  seeSelectedPartners: "See the partners selected for this requirement",
  noMatch: "No candidates match this filter",
  clearFilter: "Clear filter",
  pagination: "Pagination",
  previousPage: "Previous page",
  pageOf: (page: number, last: number) => `Page ${page} of ${last}`,
  nextPage: "Next page",
  heading: "Submitted candidates",
  noneYet: "No candidates have been submitted yet. A selected partner's candidates appear here once they approve.",
  submittedCount: (count: number) => `${formatCount(count, "en")} ${count === 1 ? "candidate" : "candidates"} submitted by partners.`,
  byPartner: (partner: string, count: string) => `Submitted by ${partner}: ${count}`,
  seeSubmitted: "See submitted candidates",
};

export const submissionEmployerMessages = await defineMessages(en, {
  lt: () => import("./submission-employer.lt"),
  ar: () => import("./submission-employer.ar"),
  pl: () => import("./submission-employer.pl"),
  cs: () => import("./submission-employer.cs"),
  de: () => import("./submission-employer.de"),
});

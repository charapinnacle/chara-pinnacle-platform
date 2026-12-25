import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-refusals.lt";
import ar from "#translations/network/submission-refusals.ar";
import pl from "#translations/network/submission-refusals.pl";
import cs from "#translations/network/submission-refusals.cs";
import de from "#translations/network/submission-refusals.de";

// What the server actions of candidate submissions answer when they refuse: the partner's request, the candidate's answer
// and withdrawal, and the employer's stage changes, notes and documents of a submitted candidate.
export const en = {
  releaseOff: "Candidate submissions are not available at the moment.",
  suspended: "Your company is suspended, so it cannot submit candidates.",
  notListed: "Your company cannot submit candidates at the moment: it must be listed in the partner directories and visible.",
  notAllowed: "You are not allowed to submit candidates for this company.",
  notOpenToYou: "The employer has not opened candidate submissions to your company for this requirement.",
  requirementNotOpen: "The requirement is not open at the moment, so no candidate can be submitted.",
  plan: "Submitting candidates needs a paid partner plan.",
  commitment: "Your company's owner must accept the current employer-pays commitment before your company can submit candidates.",
  requirementNotFound: "This requirement is not available. Reload the page.",
  tooManyChanges: "Too many changes were made today. Try again tomorrow.",
  limit: "Your plan's limit of candidate submissions this month is reached.",
  requestNotFound: "This request could not be found, or a document you chose was removed. Reload the page.",
  answered: "This request was already answered. Reload the page to see its status.",
  expired: "This request expired, so it can no longer be answered.",
  submissionsClosed: "This request is no longer open because the employer is no longer taking candidates from this partner.",
  closed: "The requirement is no longer open, so the request can no longer be approved. You can still decline it.",
  alreadySubmitted: "You have already been submitted for this requirement by another company, so you can only decline this request.",
  scanning: "A document you chose is still being checked. Try again in a minute, or approve without it.",
  documents: "Choose fewer documents, all of them your own.",
  accountClosing: "Your account is being closed, so nothing can be shared.",
  notWithdrawable: "This submission can no longer be withdrawn. Reload the page to see its status.",
  completePassport: "Complete your passport before you approve.",
  pipeline: {
    alreadyMoved: "This candidate was already moved or withdrew. Reload to see the current stage.",
    notFound: "This candidate could not be found.",
    suspended: "Your organisation is suspended, so stages cannot be changed.",
    noPlan: "Your organisation has no active paid plan, so stages cannot be changed.",
    noShortlisting: "Your plan does not include shortlisting.",
    reasonLength: (min: number) => `The reason must be ${min} to ${formatCount(1000, "en")} characters long.`,
    skippedTransition: "Skipped: this move is not allowed from its stage, or the candidate withdrew",
    skippedNotFound: "Skipped: this candidate could not be found",
    skippedShortlisting: "Skipped: your plan does not include shortlisting",
    noteNoPlan: "Your organisation has no active paid plan, so notes cannot be added.",
    noteSuspended: "Your organisation is suspended, so notes cannot be added.",
    noteInvalid: "The note could not be saved. Check it and try again.",
    documentUnavailable: "This document is no longer available.",
    documentNotScanned: "This file is still being checked and cannot be opened yet.",
  },
};

export const submissionRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-refusals.lt"),
  ar: () => import("./submission-refusals.ar"),
  pl: () => import("./submission-refusals.pl"),
  cs: () => import("./submission-refusals.cs"),
  de: () => import("./submission-refusals.de"),
});

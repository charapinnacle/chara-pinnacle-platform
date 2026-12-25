import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-labels.lt";
import ar from "#translations/network/submission-labels.ar";
import pl from "#translations/network/submission-labels.pl";
import cs from "#translations/network/submission-labels.cs";
import de from "#translations/network/submission-labels.de";

// The words of a candidate submission that the partner's, the candidate's and the employer's pages share: the status as
// each reads it, who moved a stage, the partner that proposed a candidate, and the dated events, whose date sits in a
// <time> tag.
export const en = {
  partner: {
    awaiting_candidate: "Awaiting candidate",
    declined_by_candidate: "Declined by candidate",
    expired: "Expired",
    submitted: "Submitted",
    viewed: "Viewed by the employer",
    shortlisted: "Shortlisted",
    interview: "Interview",
    offer: "Offer",
    hired: "Hired",
    rejected: "Not selected",
    withdrawn: "Withdrawn by candidate",
  },
  candidate: {
    awaiting_candidate: "Waiting for your answer",
    declined_by_candidate: "Declined",
    expired: "Expired",
    submitted: "Submitted",
    viewed: "Viewed by the employer",
    shortlisted: "Shortlisted",
    interview: "Interview",
    offer: "Offer",
    hired: "Hired",
    rejected: "Not selected",
    withdrawn: "Withdrawn",
  },
  employer: {
    submitted: "Submitted",
    viewed: "Viewed",
    shortlisted: "Shortlisted",
    interview: "Interview",
    offer: "Offer",
    hired: "Hired",
    rejected: "Not selected",
    withdrawn: "Withdrawn",
  },
  closed: "Closed",
  actors: { candidate: "By you", employer: "By the employer", system: "Automatic" },
  candidateFallback: "Candidate",
  submittedBy: (partner: string) => `Submitted by ${partner}`,
  proposedBy: (partner: string, title: string) => `Proposed by ${partner} for ${title}`,
  dates: {
    received: (date: string) => `Received <time>${date}</time>`,
    answerBy: (date: string) => `Answer by <time>${date}</time>`,
    requestSent: (date: string) => `Request sent <time>${date}</time>`,
    approved: (date: string) => `Approved <time>${date}</time>`,
    closed: (date: string) => `Closed <time>${date}</time>`,
    expired: (date: string) => `Expired <time>${date}</time>`,
    answered: (date: string) => `Answered <time>${date}</time>`,
    withdrawn: (date: string) => `Withdrawn <time>${date}</time>`,
    submitted: (date: string) => `Submitted <time>${date}</time>`,
    lastChange: (date: string) => `Last change <time>${date}</time>`,
  },
};

export const submissionLabels = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-labels.lt"),
  ar: () => import("./submission-labels.ar"),
  pl: () => import("./submission-labels.pl"),
  cs: () => import("./submission-labels.cs"),
  de: () => import("./submission-labels.de"),
});

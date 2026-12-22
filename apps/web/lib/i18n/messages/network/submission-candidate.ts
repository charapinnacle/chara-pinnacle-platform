import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-candidate.lt";
import ar from "#translations/network/submission-candidate.ar";
import pl from "#translations/network/submission-candidate.pl";
import cs from "#translations/network/submission-candidate.cs";
import de from "#translations/network/submission-candidate.de";

// The candidate's pages of submission requests and submissions: the list, one request or submission with what it means,
// the way to report a fee demand, and the submissions in the journey tracker.
export const en = {
  title: "Submissions",
  description:
    "Recruitment and staffing companies ask your permission before they submit you to an employer. Nothing is shared until you approve.",
  feeDemandHint: "If a company asks you for a fee, open its request and choose Report a fee demand.",
  emptyTitle: "No submission requests yet",
  emptyDescription: "When a recruitment or staffing company asks to submit you for a job, the request appears here.",
  waitingHeading: "Waiting for your answer",
  noneWaiting: "No request is waiting for your answer.",
  from: (partner: string, place: string) => `From ${partner} · ${place}`,
  answeredHeading: "Answered",
  requestTitle: "Submission request",
  proposedByLabel: "Proposed by",
  employerLabel: "Employer",
  notNamed: "Not named by the employer",
  destination: "Destination",
  startDate: "Start date",
  notSet: "Not set",
  workersNeeded: "Workers needed",
  answerBy: "Answer by",
  theEmployer: "the employer",
  proposedLine: (partner: string, place: string) => `Proposed by ${partner} · ${place}`,
  allSubmissions: "All submissions",
  statusHeading: "Status",
  timeline: "Timeline",
  reasonFromEmployer: "Reason from the employer",
  noteFromEmployer: "Note from the employer",
  wouldLikeToSubmit: (partner: string) => `${partner} would like to submit you as a candidate for this job.`,
  requestHeading: "The request",
  noteFrom: (partner: string) => `Note from ${partner}`,
  answerHeading: "Your answer",
  alreadyProposed: (partner: string) =>
    `You have already been proposed for this requirement by ${partner}, so you can only decline this request.`,
  approveIntro: (partner: string) =>
    `Approve to let ${partner} submit you: the employer then reads your profile and the documents you choose. You can withdraw at any time, which ends the employer's access.`,
  nextSteps: {
    declined_by_candidate: "You declined this request. Nothing was shared with the employer.",
    expired: "You did not answer this request in time, so it expired. Nothing was shared with the employer.",
    submitted: "The employer can now read your profile and the documents you chose. You can withdraw at any time.",
    viewed: "The employer has looked at your profile. You can withdraw at any time.",
    shortlisted: "The employer shortlisted you. You can withdraw at any time.",
    interview: "The employer would like to interview you. You can withdraw at any time.",
    offer: "The employer is making you an offer. You can withdraw at any time.",
    hired: "The employer marked you as hired. You can still withdraw, which ends the employer's access to your documents.",
    rejected: "The employer did not select you for this requirement. You can withdraw to end the access to your documents.",
    withdrawn: "You withdrew this submission. The employer can no longer open your documents.",
  },
  closedNextStep:
    "This request is no longer open because the employer is no longer taking candidates from this partner. Nothing was shared with the employer.",
  reportFeeDemand: (partner: string) => `Report a fee demand by ${partner}`,
  trackerHeading: "Proposed by recruitment and staffing companies",
};

export const submissionCandidateMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-candidate.lt"),
  ar: () => import("./submission-candidate.ar"),
  pl: () => import("./submission-candidate.pl"),
  cs: () => import("./submission-candidate.cs"),
  de: () => import("./submission-candidate.de"),
});

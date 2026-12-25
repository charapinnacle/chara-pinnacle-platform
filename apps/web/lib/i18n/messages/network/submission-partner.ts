import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-partner.lt";
import ar from "#translations/network/submission-partner.ar";
import pl from "#translations/network/submission-partner.pl";
import cs from "#translations/network/submission-partner.cs";
import de from "#translations/network/submission-partner.de";

// The recruitment or staffing company's pages of candidate submissions: every candidate it asked to submit, one
// requirement's candidates, the request form's page, and what each status means for the partner.
export const en = {
  title: "Submissions",
  description: "The candidates your company asked to submit to employers, newest first. A candidate is submitted only once they approve.",
  candidates: "Candidates",
  submitCandidate: "Submit a candidate",
  cannotSubmitMore: "Your company cannot submit more candidates for this requirement at the moment.",
  seeResponse: "See your response",
  newIntro:
    "The candidate receives a request by email and in their worker account, or an invitation to create one. Nothing reaches the employer until the candidate approves and chooses which documents to share.",
  usage: (used: number, limit: number) => `${formatCount(used, "en")} of ${formatCount(limit, "en")} submissions used this month`,
  seeRequirementCandidates: "See the candidates of this requirement",
  cannotSubmit:
    "Your company cannot submit candidates for this requirement at the moment: the employer must select your company, or allow it to submit candidates, and the requirement must be open.",
  emptyTitle: "No candidates submitted yet",
  emptyCanSubmit: "Ask a candidate for permission to submit them. The employer sees the candidate once they approve.",
  emptyCannotSubmit:
    "Once the employer selects your company, or allows it to submit candidates, you can ask candidates for their permission to be submitted.",
  seeResponses: "See your responses",
  cursorIgnored: "That page no longer exists, so the newest candidates are shown.",
  count: (count: number) => `${formatCount(count, "en")} ${count === 1 ? "candidate" : "candidates"}`,
  newest: (count: number) => `The newest ${formatCount(count, "en")} ${count === 1 ? "candidate" : "candidates"}`,
  hidden: "Hidden by moderation",
  hiddenEffect: "The employer no longer sees this candidate.",
  seeReasons: "See the reasons and how to appeal",
  yourNote: (note: string) => `Your note: ${note}`,
  stagesOf: (name: string) => `Stages of ${name}`,
  stagesOfCandidate: "Stages of the candidate",
  showMore: "Show more candidates",
  firstPage: "Back to the first page",
  nextSteps: {
    awaiting_candidate: "The candidate has not answered yet. Nothing reaches the employer until they approve.",
    declined_by_candidate: "The candidate declined. Nothing was shared with the employer.",
    expired: "The candidate did not answer in time. Nothing was shared with the employer.",
    submitted: "The candidate approved. The employer can read the profile and the documents the candidate chose.",
    viewed: "The employer has opened the candidate's profile.",
    shortlisted: "The employer shortlisted the candidate.",
    interview: "The employer is interviewing the candidate.",
    offer: "The employer is making the candidate an offer.",
    hired: "The employer marked the candidate as hired.",
    rejected: "The employer did not select the candidate.",
    withdrawn: "The candidate withdrew. The employer can no longer open the documents.",
  },
  closedNextStep:
    "Candidate submissions are closed for your company on this requirement, so this request ended before the candidate answered. Nothing was shared with the employer.",
};

export const submissionPartnerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-partner.lt"),
  ar: () => import("./submission-partner.ar"),
  pl: () => import("./submission-partner.pl"),
  cs: () => import("./submission-partner.cs"),
  de: () => import("./submission-partner.de"),
});

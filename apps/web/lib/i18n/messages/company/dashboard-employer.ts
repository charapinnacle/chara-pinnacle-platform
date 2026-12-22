import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/dashboard-employer.lt";
import ar from "#translations/company/dashboard-employer.ar";
import pl from "#translations/company/dashboard-employer.pl";
import cs from "#translations/company/dashboard-employer.cs";
import de from "#translations/company/dashboard-employer.de";

// The employer dashboard: the entry before the two-step check, the hiring figures, and the partner network part with its
// workforce requirements, responses, invited partners and submitted candidates.
export const en = {
  enterCodeToSeeFigures: "Enter your two-step code to see the figures of your hiring.",
  ownersSeeFiguresOnceSetUp: "Owners and admins see the figures of their hiring once two-step verification is set up.",
  figuresAfterCheck:
    "Your open vacancies, new applications and applicants by stage appear here after the two-step check, because they include data about candidates.",
  suspended: "This organisation is suspended, so its figures are not available.",
  firstStepsNotLoaded: "The first steps could not be loaded",
  noVacanciesYet: "No vacancies yet",
  ownerCreatesVacancies: "An owner or admin creates the vacancies of your company.",
  nothingHereYet: "Nothing here yet",
  publishVacancy: "Publish a vacancy and its applications will be counted here.",
  createFirstVacancy: "Create your first vacancy",
  activeJobsNotCounted: "The active jobs could not be counted",
  activeJobs: "Active jobs",
  newApplicationsNotCounted: "The new applications could not be counted",
  newApplications: "New applications",
  inLast7Days: "in the last 7 days",
  networkQuestion: "Who can help me fill my workforce requirement?",
  postWorkforceRequirement: "Post workforce requirement",
  networkNotLoaded: "The partner network figures could not be loaded",
  unreadNotLoaded: "Your unread messages could not be loaded",
  workforceRequirements: "Workforce requirements",
  companyProfile: "Company profile",
  billing: "Billing",
  postJob: "Post job",
  planNotLoaded: "The plan could not be loaded",
  openRequirementsNotCounted: "The open workforce requirements could not be counted",
  applications: "Applications",
  applicants: "Applicants",
  applicantsByStageNotCounted: "The applicants by stage could not be counted",
  responses: (count: number) => plural("en", count, { one: `${formatCount(count, "en")} response`, other: `${formatCount(count, "en")} responses` }),
  responsesTo: (title: string) => ` to ${title}`,
  selected: (count: number) => `, ${formatCount(count, "en")} selected`,
  invitedNoAnswer: (count: number) => `, ${formatCount(count, "en")} invited without an answer yet`,
  closes: (date: string) => ` · closes ${date}`,
  decideOn: (count: number) =>
    plural("en", count, { one: `Decide on ${formatCount(count, "en")} response`, other: `Decide on ${formatCount(count, "en")} responses` }),
  invitePartners: "Invite partners",
  seeResponses: "See the responses",
  forRequirement: (title: string) => ` for ${title}`,
  postToAsk: "Post a workforce requirement to ask partners for a group of workers, for example 20 welders for Germany.",
  ownerPostsRequirements: "An owner or admin of your company posts workforce requirements to ask partners for a group of workers.",
  draftsNotPublished: (count: number) =>
    plural("en", count, { one: "1 draft is not published yet.", other: `${formatCount(count, "en")} drafts are not published yet.` }),
  publishDraft: "Publish a draft",
  open: "Open",
  paused: "Paused",
  drafts: "Drafts",
  seeAllRequirements: (count: number) => `See all ${formatCount(count, "en")} requirements`,
  seeYourRequirements: "See your requirements",
  partnersInvitedSelected: "Partners invited and selected",
  inviteFromRequirement: "Invite recruitment or staffing partners from a requirement.",
  invited: "Invited",
  selectedPartners: "Selected partners",
  answers: {
    waiting: "Waiting for the partner's answer",
    accepted: "Accepted, response to come",
    responded: "Responded",
    declined: "Declined",
  },
  invitedPartners: (count: number) => plural("en", count, { one: `${formatCount(count, "en")} partner`, other: `${formatCount(count, "en")} partners` }),
  invitedRecruitment: (count: number) => `${formatCount(count, "en")} recruitment`,
  invitedStaffing: (count: number) => `${formatCount(count, "en")} staffing`,
  invitedSummary: (partners: string, parts: string) => `${partners}: ${parts}`,
  listSeparator: ", ",
  responsesWaitingTitle: "Responses waiting for your decision",
  noNewResponse: (count: number) =>
    plural("en", count, {
      one: `No new response waits. ${formatCount(count, "en")} shortlisted response waits for your selection.`,
      other: `No new response waits. ${formatCount(count, "en")} shortlisted responses wait for your selection.`,
    }),
  noResponseWaits: "No response waits for your decision. Partners' responses to your open requirements show here.",
  waitingForDecision: "Waiting for a decision",
  updatedSinceOpened: "Updated since you last opened them",
  shortlisted: "Shortlisted",
  compareResponsesTo: (title: string) => `Compare the responses to ${title}`,
  submittedCandidates: "Submitted candidates",
  noCandidatesYet: "No candidates submitted yet. Partners you shortlist or select can submit candidates for your requirement.",
  reviewNewCandidates: (count: number) =>
    plural("en", count, { one: `Review ${formatCount(count, "en")} new candidate`, other: `Review ${formatCount(count, "en")} new candidates` }),
  seeSubmittedCandidates: "See the submitted candidates",
  newNotOpened: "New, not opened yet",
  savedPartners: "Saved partners",
  savePartnersHint: "Save partners from their profile to find them here.",
  followedCompanies: "Followed companies",
  followHint: "Follow partners and companies from their page to hear when they publish.",
};

export const dashboardEmployerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./dashboard-employer.lt"),
  ar: () => import("./dashboard-employer.ar"),
  pl: () => import("./dashboard-employer.pl"),
  cs: () => import("./dashboard-employer.cs"),
  de: () => import("./dashboard-employer.de"),
});

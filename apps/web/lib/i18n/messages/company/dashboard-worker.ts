import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/dashboard-worker.lt";
import ar from "#translations/company/dashboard-worker.ar";
import pl from "#translations/company/dashboard-worker.pl";
import cs from "#translations/company/dashboard-worker.cs";
import de from "#translations/company/dashboard-worker.de";

// The worker's dashboard: availability, the Find Workers card and its contact requests, the figures and the latest
// applications. The <hidden> tag holds words only a screen reader reads.
export const en = {
  availability: "Availability",
  availableNow: "Available now",
  availableFrom: (date: string) => `Available from ${date}`,
  notAvailable: "Not available",
  notSet: "Not set",
  changeAvailability: "Change availability",
  setAvailability: "Set availability",
  findWorkers: "Find Workers",
  visibleInFindWorkers: "Visible in Find Workers",
  confirmBy: (date: string) => `Please confirm by ${date} that your card should stay visible.`,
  confirmOrTurnOff: "Confirm or turn off",
  turnOff: "Turn off",
  notVisibleInFindWorkers: "Not visible in Find Workers",
  hiddenWhileSuspended: "Your card is hidden while your account is suspended or being deleted.",
  letEmployersFind: "Let employers and recruitment companies find your card, without your name.",
  learnMore: "Learn more<hidden> about Find Workers</hidden>",
  answerContactRequests: "Answer the contact requests",
  seeContactRequests: "See your contact requests",
  contactRequestsNotCounted: "Your contact requests could not be counted",
  noContactRequests: "No contact requests received yet.",
  contactRequestsReceived: (count: number) =>
    plural("en", count, {
      one: `${formatCount(count, "en")} contact request received.`,
      other: `${formatCount(count, "en")} contact requests received.`,
    }),
  contactRequestsWaiting: (count: number, pending: number) =>
    plural("en", count, {
      one: `${formatCount(count, "en")} contact request received, ${formatCount(pending, "en")} waiting for your answer.`,
      other: `${formatCount(count, "en")} contact requests received, ${formatCount(pending, "en")} waiting for your answer.`,
    }),
  applications: "Applications",
  updated: (relative: string) => `Updated ${relative}`,
  viewAllApplications: "View all applications",
  searchJobs: "Search jobs",
  updatePassport: "Update passport",
  addSkills: "Add skills",
  profileCompletion: "Profile completion",
  findWorkersCardNotLoaded: "Your Find Workers card could not be loaded",
  submissionRequestsNotCounted: "Your submission requests could not be counted",
  submissionRequests: "Submission requests",
  waitingForYourAnswer: "Waiting for your answer",
  savedJobsNotCounted: "Your saved jobs could not be counted",
  savedJobs: "Saved jobs",
  followedNotCounted: "Your followed companies could not be counted",
  followedCompanies: "Followed companies",
  applicationsNotLoaded: "Your applications could not be loaded",
  noApplicationsYet: "No applications yet",
  addOccupationFirst: "Start by adding your occupation to your passport: you need it to apply, and employers see it first.",
  completePassport: "Complete your passport",
  passportReady: "Your passport is ready to share. Find a vacancy that fits you and apply: each change of its stage shows here.",
  browseVacancies: "Browse vacancies",
  applicationsByStage: "Applications by stage",
};

export const dashboardWorkerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./dashboard-worker.lt"),
  ar: () => import("./dashboard-worker.ar"),
  pl: () => import("./dashboard-worker.pl"),
  cs: () => import("./dashboard-worker.cs"),
  de: () => import("./dashboard-worker.de"),
});

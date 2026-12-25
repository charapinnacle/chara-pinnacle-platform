import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/job-orders.lt";
import ar from "#translations/network/job-orders.ar";
import pl from "#translations/network/job-orders.pl";
import cs from "#translations/network/job-orders.cs";
import de from "#translations/network/job-orders.de";

// The job order marketplace of a recruitment or staffing company: the list, one job order, the response page's frame and
// why a company sees nothing.
export const en = {
  jobOrders: "Job orders",
  jobOrder: "Job order",
  intro:
    "Workforce requirements that employers published for recruitment and staffing companies. Job orders that fit the countries you serve and the occupations you list show in full on a paid plan; the others show their title.",
  howOrdered: "How job orders are ordered",
  newestFirst: "Newest first, by the time the employer published the job order. Job orders published at the same moment keep a fixed order.",
  emailMe: "Email me about new job orders that fit",
  filtersIgnored: "Some filters were ignored",
  tooManyRequests: "Too many requests. Please wait a minute and try again.",
  refusals: {
    not_listed: "Job orders are shown to companies listed in the partner directories. Yours is not listed yet.",
    profile_hidden: "Our team hid your company profile, so job orders are not shown to your company.",
    organization_suspended: "Your company is suspended, so job orders are not shown to it.",
  },
  seeReview: "See the review of your company",
  seeDecision: "See the decision",
  results: {
    starts: (date: string) => `Starts <time>${date}</time>`,
    published: (date: string) => `Published <time>${date}</time>`,
    whyTitleOnly: (title: string) => `Why only the title of ${title} is shown`,
    noMatch: "No job orders match your filters",
    noneYet: "There are no open job orders yet",
    fewerFilters: "Try fewer filters or another destination.",
    appearHere: "New job orders appear here as employers publish them.",
    clearFilters: "Clear filters",
    showMore: "Show more job orders",
    firstPage: "Back to the first page",
  },
  detail: {
    noLongerOpen: "This job order is no longer open",
    noLongerOpenWhy: "The employer paused, closed or filled it, or it was removed by moderation.",
    seeOpen: "See the open job orders",
    report: "Report this job order",
  },
  respond: {
    title: "Respond to a job order",
    heading: "Respond to this job order",
    crumb: "Respond",
  },
  view: {
    titleOnly: "Only the title is shown to your company",
    destination: "Destination",
    numberOfWorkers: "Number of workers",
    allDestinationCountries: "All destination countries",
    industry: "Industry",
    notStated: "Not stated",
    startDate: "Start date",
    projectDuration: "Project duration",
    permanent: "Permanent or open-ended",
    employmentType: "Employment type",
    experience: "Experience",
    salary: "Salary or budget",
    accommodation: "Accommodation",
    workPermit: "Work permit support",
    visa: "Visa support",
    recruitment: "Recruitment",
    partners: "Workforce partners",
    publishedOn: "Published on",
    openUntil: "Open until",
    responses: "Responses",
    occupations: "Occupations",
    skills: "Skills",
    yes: "Yes",
    no: "No",
  },
};

export const jobOrderMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./job-orders.lt"),
  ar: () => import("./job-orders.ar"),
  pl: () => import("./job-orders.pl"),
  cs: () => import("./job-orders.cs"),
  de: () => import("./job-orders.de"),
});

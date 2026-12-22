import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers.lt";
import ar from "#translations/network/find-workers.ar";
import pl from "#translations/network/find-workers.pl";
import cs from "#translations/network/find-workers.cs";
import de from "#translations/network/find-workers.de";

// Find Workers of an organisation: the page, its results, why a search is refused, the line that says what a card matched,
// the saved cards, and the refusals of saving a card.
export const en = {
  title: "Find workers",
  intro:
    "Workers who chose to be found by companies. Cards show what a worker does, where they live and want to work, and when they are available, never their name, photo or contact details.",
  howOrdered: "How results are ordered",
  searchingForRequirement: (title: string) => `Searching for the requirement <link>${title}</link>. Cards you save are kept with it.`,
  someFiltersIgnored: "Some filters were ignored",
  worker: "Worker",
  findPartnersFrom: (country: string) => `Find recruitment partners for workers from ${country}`,
  requestSentOn: (date: string) => `Request sent on <time>${date}</time>`,
  viewFullProfile: "View full profile",
  ofWorker: (label: string) => ` of ${label}`,
  refusals: {
    not_listed: "Find Workers is for companies listed in the partner directories. Yours is not listed yet.",
    profile_hidden: "Our team hid your company profile, so Find Workers is not available to your company.",
    organization_suspended: "Your organisation is suspended, so Find Workers is not available to it.",
    plan_required:
      "Find Workers is part of the paid plans. Companies on a paid plan search workers who chose to be found, by occupation, country, languages, experience and availability. Cards never show a name, a photo or contact details.",
  },
  upgradePlan: "Upgrade your plan",
  seeReview: "See the review of your company",
  seeDecision: "See the decision",
  askOwner: "Ask an owner or admin of your organisation to choose a plan.",
  tooManySearches: "Too many searches. Please wait a minute and try again.",
  advancedRequired:
    "Skills, languages, experience, industry, employment type and work authorisation filters are available on Professional and Enterprise.",
  searchWithoutThem: "Search without them",
  results: "Results",
  noMatchTitle: "No workers match your search",
  noMatchDescription: "Try fewer filters or another occupation.",
  noneVisibleTitle: "No workers are visible yet",
  noneVisibleDescription: "Workers appear here once they choose to be found by companies.",
  clearFilters: "Clear filters",
  workers: "Workers",
  showMore: "Show more workers",
  backToFirstPage: "Back to the first page",
  noLongerVisible: "This worker is no longer visible.",
  noLongerVisibleLabel: "worker no longer visible",
  savedForRequirement: "Saved for this requirement",
  savedWorkers: "Saved workers",
  noSaved: "No saved workers yet. Press Save on a card to keep it here.",
  matchedOn: (items: string) => `Matched on: ${items}`,
  withCountry: (label: string, country: string) => `${label} ${country}`,
  matchLabels: {
    occupation: "occupation",
    headline: "headline",
    skills: "skills",
    current_country: "current country",
    destination: "destination",
    availability: "availability",
    experience: "experience",
    industry: "industry",
    employment_type: "employment type",
    work_authorization: "work authorisation",
  },
  noWorkersFound: "No workers found.",
  workersShown: (count: number) =>
    plural("en", count, {
      one: `${formatCount(count, "en")} worker shown. More are on the next page.`,
      other: `${formatCount(count, "en")} workers shown. More are on the next page.`,
    }),
  workersFound: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} worker found.`, other: `${formatCount(count, "en")} workers found.` }),
  directContact: {
    partner_required: "Contact through a licensed partner",
    blocked: "Direct contact is not allowed",
  },
  actions: {
    releaseOff: "Find Workers is not available at the moment.",
    notVisible: "This worker is no longer visible in Find Workers.",
    requirementClosed: "Cards can no longer be saved for this requirement because it is closed.",
    notInPlan: "Find Workers is part of the paid plans.",
  },
};

export const findWorkersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers.lt"),
  ar: () => import("./find-workers.ar"),
  pl: () => import("./find-workers.pl"),
  cs: () => import("./find-workers.cs"),
  de: () => import("./find-workers.de"),
});

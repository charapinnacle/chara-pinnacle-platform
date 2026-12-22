import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/find-employers.lt";
import ar from "#translations/network/find-employers.ar";
import pl from "#translations/network/find-employers.pl";
import cs from "#translations/network/find-employers.cs";
import de from "#translations/network/find-employers.de";

// Find Employers of a recruitment or staffing company: the page, its results, why a search is refused, the saved searches,
// and the refusals of saving or deleting one.
export const en = {
  title: "Find employers",
  intro:
    "Employers with a public company page, and the open job orders you can supply, newest activity first. Where an employer chose not to be named, its job order is listed on its own as “Company not named”.",
  howOrdered: "How results are ordered",
  someFiltersIgnored: "Some filters were ignored",
  jobOrdersOf: (name: string) => `Job orders of ${name}`,
  whyOnlyTitle: (title: string) => `Why only the title of ${title} is shown`,
  openJobOrder: "Open job order",
  refusals: {
    not_listed: "Find Employers is for companies listed in the partner directories. Yours is not listed yet.",
    profile_hidden: "Our team hid your company profile, so Find Employers is not available to your company.",
    organization_suspended: "Your company is suspended, so Find Employers is not available to it.",
    plan_required: "Find Employers is part of the paid partner plans. Choose a plan to search employers and their job orders.",
  },
  choosePlan: "Choose a plan",
  seeReview: "See the review of your company",
  seeDecision: "See the decision",
  askOwner: "Ask an owner or admin of your company to choose a plan.",
  tooManySearches: "Too many searches. Please wait a minute and try again.",
  advancedRequired: "Occupation and size filters are available on Professional.",
  searchWithoutThem: "Search without them",
  noMatchTitle: "No employers or job orders match your filters",
  noneTitle: "No employers or job orders fit your profile yet",
  noMatchDescription: "Try fewer filters or another destination.",
  noneDescription: "Employers appear here when they publish a company page or a job order for the countries you serve.",
  clearFilters: "Clear filters",
  editWhereYouServe: "Edit Where do you serve",
  results: "Employers and job orders",
  showMore: "Show more results",
  backToFirstPage: "Back to the first page",
  savedSearches: "Saved searches",
  noSavedSearches: "No saved searches yet. Choose filters and press Save search.",
  resultsShown: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} result shown`, other: `${formatCount(count, "en")} results shown` }),
  resultsShownMore: (count: number) =>
    plural("en", count, {
      one: `${formatCount(count, "en")} result shown, more on the next page`,
      other: `${formatCount(count, "en")} results shown, more on the next page`,
    }),
  vacancies: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} public vacancy`, other: `${formatCount(count, "en")} public vacancies` }),
  jobOrders: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} open job order for you`, other: `${formatCount(count, "en")} open job orders for you` }),
  jobOrdersNewest: (count: number, shown: number) =>
    plural("en", count, {
      one: `${formatCount(count, "en")} open job order for you, the ${formatCount(shown, "en")} newest shown`,
      other: `${formatCount(count, "en")} open job orders for you, the ${formatCount(shown, "en")} newest shown`,
    }),
  atLeastWorkers: (count: number) => `at least ${formatCount(count, "en")} workers`,
  actions: {
    releaseOff: "Find Employers is not available at the moment.",
    chooseFilter: "Choose at least one filter to save a search.",
    notInPlan: "Saved searches are available on Professional and Enterprise.",
    invalid: "Choose the filters from the lists to save a search.",
    alreadyDeleted: "This saved search was already deleted.",
  },
};

export const findEmployersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-employers.lt"),
  ar: () => import("./find-employers.ar"),
  pl: () => import("./find-employers.pl"),
  cs: () => import("./find-employers.cs"),
  de: () => import("./find-employers.de"),
});

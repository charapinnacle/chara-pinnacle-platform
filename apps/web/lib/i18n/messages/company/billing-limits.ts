import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-limits.lt";
import ar from "#translations/company/billing-limits.ar";
import pl from "#translations/company/billing-limits.pl";
import cs from "#translations/company/billing-limits.cs";
import de from "#translations/company/billing-limits.de";

// The texts of one plan limit: its label, the counted noun, the usage, the refusal at the limit, the line of a limit of 0,
// and the comparison with the higher plans.
type LimitTexts = {
  label: string;
  noun: (count: number) => string;
  usage: (used: number, limit: number) => string;
  refused: string;
  notIncluded: string;
  notIncludedIn: (plan: string) => string;
  includes: (plan: string, value: number) => string;
  comparison: (parts: string) => string;
};

// English counts the noun ("2 of 3 countries served"); base is the noun without "this month", as a limit of 0 names it.
function english(one: string, other: string, label: string, base: string): LimitTexts {
  return {
    label,
    noun: (count) => plural("en", count, { one, other }),
    usage: (used, limit) => `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one, other })}`,
    refused: `Your plan's limit of ${other} is reached.`,
    notIncluded: `${base} are not included in your plan.`,
    notIncludedIn: (plan) => `${base} are not included in your ${plan} plan.`,
    includes: (plan, value) => `${plan} includes ${formatCount(value, "en")} ${plural("en", value, { one, other })}`,
    comparison: (parts) => `${parts}.`,
  };
}

// The plan limits as the upgrade prompts, the refusals at a limit and the usage lines name them (FR-R1 AC12). A response
// to a job order and a response to an employer's workforce request are one limit key, named after what the partner type
// answers; items is any key the pages do not know.
export const en = {
  limits: {
    active_jobs: english("open vacancy", "open vacancies", "Open vacancies", "Open vacancies"),
    members: english("team member", "team members", "Team members", "Team members"),
    markets: english("country served", "countries served", "Countries served", "Countries served"),
    listed_occupations: english("occupation listed", "occupations listed", "Occupations listed", "Occupations listed"),
    workforce_listings: english("workforce listing", "workforce listings", "Workforce listings", "Workforce listings"),
    candidate_submissions_per_month: english(
      "candidate submission this month",
      "candidate submissions this month",
      "Candidate submissions this month",
      "Candidate submissions",
    ),
    messages_per_month: english("message this month", "messages this month", "Messages this month", "Messages"),
    active_requirements: english(
      "open workforce requirement",
      "open workforce requirements",
      "Open workforce requirements",
      "Open workforce requirements",
    ),
    partner_invitations_per_requirement: english("invitation", "invitations", "Invitations", "Invitations"),
  },
  responses: {
    jobOrders: english(
      "job order response this month",
      "job order responses this month",
      "Job order responses this month",
      "Job order responses",
    ),
    workforceRequests: english(
      "response to workforce requests this month",
      "responses to workforce requests this month",
      "Responses to workforce requests this month",
      "Responses to workforce requests",
    ),
  },
  items: english("items", "items", "Items", "Items"),
  genericLimit: "Your plan's limit is reached.",
  onPlan: (usage: string, plan: string) => `${usage} on your ${plan} plan.`,
  onYourPlan: (usage: string) => `${usage} on your plan.`,
  resetsOn: (date: string) => `The count starts again on ${date}.`,
  noLimit: (plan: string) => `${plan} has no limit`,
  separator: "; ",
  unlimited: "Unlimited",
  usedOf: (used: number, limit: number) => `${used} of ${limit}`,
  upgradeToAddMore: "<link>Upgrade your plan</link> to add more.",
};

export const billingLimitsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-limits.lt"),
  ar: () => import("./billing-limits.ar"),
  pl: () => import("./billing-limits.pl"),
  cs: () => import("./billing-limits.cs"),
  de: () => import("./billing-limits.de"),
});

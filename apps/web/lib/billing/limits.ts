import type { PublicPlan } from "@/lib/billing/pricing";
import { formatDate } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { billingLimitsMessages } from "@/lib/i18n/messages/company/billing-limits";
import { errorMessages } from "@/lib/i18n/messages/common/errors";

export type OrganizationType = "employer" | "recruitment_company" | "staffing_company";

export type UsageItem = { used: number; limit: number | null; applies: boolean; resetsAt: string | null };

export type OrgUsage = { planName: string | null; items: Readonly<Record<string, UsageItem>> };

// What the upgrade prompt says about one limit: the usage, the plan and, without a billing link, how the higher plans
// compare.
export type UsagePrompt = {
  limitKey: string;
  used: number;
  limit: number;
  resetsAt: string | null;
  planName: string | null;
  comparison: string | null;
};

type LimitTexts = ReturnType<typeof billingLimitsMessages>["limits"]["markets"];

// The texts of a limit key in the words of the pages (FR-R1 AC12). A response to a job order and a response to an
// employer's workforce request are both partner responses under one key, named after what the partner type answers.
function limitOf(key: string, type: OrganizationType, lang: Locale): LimitTexts | undefined {
  const { limits, responses } = billingLimitsMessages(lang);
  if (key === "job_order_responses_per_month") return type === "staffing_company" ? responses.workforceRequests : responses.jobOrders;
  return Object.hasOwn(limits, key) ? limits[key as keyof typeof limits] : undefined;
}

function textsOf(key: string, type: OrganizationType, lang: Locale): LimitTexts {
  return limitOf(key, type, lang) ?? billingLimitsMessages(lang).items;
}

// The noun of a limit for a count, as English counts it ("3 countries served"). The other languages name a limit as a
// label instead (limitLabel), whatever the count.
export function limitNoun(key: string, type: OrganizationType, count: number, lang: Locale): string {
  return textsOf(key, type, lang).noun(count);
}

// The name of a limit as a heading or a label before its figures: "Countries served".
export function limitLabel(key: string, type: OrganizationType, lang: Locale): string {
  return textsOf(key, type, lang).label;
}

// The message for CHARA_LIMIT_REACHED with the detail the database names; an unknown detail gets the general message, so
// no detail code reaches the page.
export function limitRefusalMessage(detail: string | null | undefined, type: OrganizationType, lang: Locale): string {
  const limit = detail ? limitOf(detail, type, lang) : undefined;
  return limit ? limit.refused : billingLimitsMessages(lang).genericLimit;
}

// A database error as the page may show it: a limit refusal in words, anything else the generic failure, never SQL.
export function limitErrorMessage(
  error: { message: string; details?: string | null },
  type: OrganizationType,
  lang: Locale,
): string {
  return error.message === "CHARA_LIMIT_REACHED" ? limitRefusalMessage(error.details, type, lang) : errorMessages(lang).genericFailure;
}

// "2 of 3 countries served"; "Aptarnaujamos šalys: 2 iš 3" in the languages that name the limit as a label.
export function usageText(key: string, type: OrganizationType, used: number, limit: number, lang: Locale): string {
  return textsOf(key, type, lang).usage(used, limit);
}

// The first line of the upgrade prompt: "2 of 3 countries served on your Basic plan.", or, for a limit of 0 (the free plan
// after a lapse, V51), "Messages are not included in your Free plan." rather than "3 of 0".
export function usagePromptText(
  key: string,
  type: OrganizationType,
  used: number,
  limit: number,
  planName: string | null,
  lang: Locale,
): string {
  const t = billingLimitsMessages(lang);
  const texts = textsOf(key, type, lang);
  if (limit > 0) {
    const usage = texts.usage(used, limit);
    return planName ? t.onPlan(usage, planName) : t.onYourPlan(usage);
  }
  return planName ? texts.notIncludedIn(planName) : texts.notIncluded;
}

export function resetText(resetsAt: string, lang: Locale): string {
  return billingLimitsMessages(lang).resetsOn(formatDate(resetsAt, lang));
}

// The plans of the organisation's type that allow more than the current limit, in their order: "Professional includes
// 10 countries served; Enterprise has no limit." Null when no plan allows more.
export function planComparison(
  plans: PublicPlan[],
  key: string,
  type: OrganizationType,
  limit: number,
  lang: Locale,
): string | null {
  const higher = plans.filter((plan) => key in plan.limits && (plan.limits[key] === null || (plan.limits[key] ?? 0) > limit));
  if (higher.length === 0) return null;
  const t = billingLimitsMessages(lang);
  const texts = textsOf(key, type, lang);
  const parts = higher.map(({ name, limits }) => {
    const value = limits[key] ?? null;
    return value === null ? t.noLimit(name) : texts.includes(name, value);
  });
  return texts.comparison(parts.join(t.separator));
}

// The team size counts the owner (FR-R1 AC8), who cannot leave, so a members limit below 1 (the free partner plans carry
// 0, AC2) allows the owner alone, as the database does when it refuses an invitation: the pages say "1 of 1", never
// "1 of 0", and a team beyond the owner on such a plan is still over the limit.
export function shownLimit(key: string, limit: number | null): number | null {
  return key === "members" && limit !== null ? Math.max(limit, 1) : limit;
}

// The limit the database refuses at, or null when it does not apply (not enforced, or the plan has none).
export function appliedLimit(usage: OrgUsage, key: string): number | null {
  const item = usage.items[key];
  return item?.applies ? item.limit : null;
}

// The plan's limit while the limits are not enforced yet (entitlements_enforced off): a form warns beyond it instead of
// refusing, so the partner knows what it will have to upgrade for. Null when the limit applies or the plan has none.
export type PlanAllowance = { limit: number; planName: string | null };

export function unenforcedAllowance(usage: OrgUsage, key: string): PlanAllowance | null {
  const item = usage.items[key];
  if (!item || item.applies || item.limit === null) return null;
  return { limit: item.limit, planName: usage.planName };
}

// The prompt for a limit that applies, null when it does not. The plans of the organisation's type are compared when
// they are given, next to the link to the billing page.
export function limitPrompt(
  usage: OrgUsage,
  key: string,
  type: OrganizationType,
  plans: PublicPlan[] | null,
  lang: Locale,
): UsagePrompt | null {
  const limit = appliedLimit(usage, key);
  const item = usage.items[key];
  if (limit === null || !item) return null;
  return {
    limitKey: key,
    used: item.used,
    limit,
    resetsAt: item.resetsAt,
    planName: usage.planName,
    comparison: plans ? planComparison(plans, key, type, limit, lang) : null,
  };
}

// The first public plan of the type, in the order of billing.plans, that has the feature: "Professional" for further
// destination countries. Null when no public plan has it.
export function featurePlanName(plans: readonly PublicPlan[], feature: string): string | null {
  return plans.find((plan) => plan.features.includes(feature))?.name ?? null;
}

import { defaultLocale } from "@/lib/i18n/locale";
import { limitLabel, limitNoun, usageText, type OrgUsage } from "@/lib/billing/limits";
import type { MatchingWorkers, PartnerRequests } from "@/lib/dashboard/connections";
import type { SubmissionStatus } from "@/lib/submissions/presentation";
import { classifyUsage } from "@/lib/billing/usage";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardPartnerMessages } from "@/lib/i18n/messages/company/dashboard-partner";
import { partnerSegments, segmentOf, type CompanySegment } from "@/lib/dashboard/segments";
import type { PartnerType } from "@/lib/validation/sign-up";
import type { ReviewStatus } from "@/lib/validation/partner-review";

type OrganizationType = "employer" | PartnerType;

type Membership = { slug: string; type: OrganizationType };

// Which organisation a company user's dashboard shows and under which segment (FR-R3 AC2, FR-R4 AC2): the one named by
// ?org=<slug> among the user's memberships, else the first of the user (the employer segment) or the first of the
// segment's type. A dashboard of the wrong type redirects to the segment of the organisation's type; an unknown slug on a
// partner segment goes back to the user's own dashboard, while the employer segment keeps its answer for outsiders (a
// page that does not exist). Organisations are in membership order.
export type DashboardTarget<T extends Membership> =
  | { kind: "employer" }
  | { kind: "redirect"; segment: CompanySegment; slug?: string }
  | { kind: "partner"; organization: T & { type: PartnerType } };

export function dashboardTarget<T extends Membership>(
  segment: CompanySegment,
  slug: string | undefined,
  organizations: readonly T[],
): DashboardTarget<T> {
  let target: T | undefined;
  if (slug !== undefined) {
    target = organizations.find((organization) => organization.slug === slug);
    if (!target) return segment === "employer" ? { kind: "employer" } : { kind: "redirect", segment: "employer" };
  } else if (segment === "employer") {
    target = organizations[0];
  } else {
    target = organizations.find((organization) => organization.type !== "employer" && partnerSegments[organization.type] === segment);
    if (!target) return { kind: "redirect", segment: "employer" };
  }
  if (!target) return { kind: "employer" };
  const own = segmentOf(target.type);
  if (own !== segment) return { kind: "redirect", segment: own, slug: target.slug };
  const { type } = target;
  return type === "employer" ? { kind: "employer" } : { kind: "partner", organization: { ...target, type } };
}

// The figures of get_partner_dashboard.
export type PartnerFigures = {
  reviewStatus: ReviewStatus;
  listed: boolean;
  profileHidden: boolean;
  profileMissing: string | null;
  profileUpdatedAt: string | null;
  listingsTotal: number;
  listingsDue: number;
  listingsStale: number;
  licencesCurrent: number;
  licencesExpiring: number;
  licencesExpired: number;
  nextLicenceExpiry: string | null;
  profileViews: number | null;
  // The threshold below which the count is hidden, set only when it is hidden.
  profileViewsFewerThan: number | null;
  profileViewsInPlan: boolean;
  // The figures of release 2b, null while job orders are off (FR-R3 AC6).
  network: NetworkFigures | null;
  // One count per submission status, null while candidate submissions are off.
  submissionStages: Record<SubmissionStatus, number> | null;
  // The inquiries and workforce requests waiting for an answer, null while messaging is off (FR-R4 AC6).
  requests: PartnerRequests | null;
  // The listed Find Workers cards fitting the company's offer, null while Find Workers is off.
  matchingWorkers: MatchingWorkers | null;
};

export type NetworkFigures = {
  // Fitting job orders (recruitment) or workforce requests (staffing): the fitting marketplace job orders and the
  // requirements the company was invited to and may still answer (FR-R3 AC4, FR-R4 AC3).
  fittingJobOrders: number;
  matchingEmployers: number;
  invitationsAwaiting: number;
  responsesOpen: number;
  responsesShortlisted: number;
  responsesSelected: number;
  responsesDeclined: number;
};

export type NextActionTarget = "profile" | "availability" | "licences" | "onboarding" | "company" | "commitment";

export type NextAction = { id: string; text: string; target: NextActionTarget };

function missingTarget(part: string): NextActionTarget {
  if (part === "legal_entity_identifier") return "company";
  // The commitment is accepted in the dashboard's own dialog (V52): onboarding sends a submitted company back here.
  if (part === "employer_pays_commitment") return "commitment";
  if (part === "agency_licence") return "licences";
  if (part === "workforce_listing") return "availability";
  return "profile";
}

// What the owner or an admin should do next, most urgent first (SOP P2-37 purpose, NFR-U4); empty when nothing waits.
// Every action is one a member cannot take (the profile, listings, licences and the review are changed by the owner or
// an admin), so a member is shown none.
export function nextActions(figures: PartnerFigures, canManage: boolean, type: PartnerType, lang: Locale): NextAction[] {
  if (!canManage) return [];
  const t = dashboardPartnerMessages(lang);
  const actions: NextAction[] = [];
  if (figures.reviewStatus === "info_requested") actions.push({ id: "review", text: t.actions.review, target: "onboarding" });
  if (figures.profileMissing) {
    const { profileActions } = t;
    const text = Object.hasOwn(profileActions, figures.profileMissing)
      ? profileActions[figures.profileMissing as keyof typeof profileActions]
      : t.profileActionOther;
    actions.push({ id: "profile", text, target: missingTarget(figures.profileMissing) });
  }
  if (figures.listingsStale > 0) actions.push({ id: "stale", text: t.actions.stale(figures.listingsStale), target: "availability" });
  if (figures.listingsDue > 0) actions.push({ id: "due", text: t.actions.due(figures.listingsDue), target: "availability" });
  if (figures.listingsTotal === 0) {
    actions.push({
      id: "listings",
      text: type === "recruitment_company" ? t.actions.listingsRecruitment : t.actions.listingsStaffing,
      target: "availability",
    });
  }
  if (figures.licencesExpired > 0) actions.push({ id: "expired", text: t.actions.expired(figures.licencesExpired), target: "licences" });
  if (figures.licencesExpiring > 0) {
    actions.push({ id: "expiring", text: t.actions.expiring(figures.licencesExpiring), target: "licences" });
  }
  if (figures.licencesCurrent + figures.licencesExpired === 0) actions.push({ id: "licences", text: t.actions.licences, target: "licences" });
  return actions;
}

// The limit keys shown in the plan block: those of release 2a, and the monthly responses and submissions while their
// features are released (FR-R3 AC9, FR-R4 AC8).
export function planUsageKeys(released: { jobOrders: boolean; submissions: boolean }): string[] {
  return [
    "markets",
    "listed_occupations",
    "workforce_listings",
    "members",
    ...(released.jobOrders ? ["job_order_responses_per_month"] : []),
    ...(released.submissions ? ["candidate_submissions_per_month"] : []),
  ];
}

// "7 of 10 workforce listings", or "7 workforce listings (no limit)" when the plan has none (FR-R4 AC8): the limit of the
// plan, as the billing page shows it, whether or not the limits are enforced yet. A limit of 0 not in use is something the
// plan leaves out, so the line says that rather than "0 of 0".
export function usageLine(usage: OrgUsage, key: string, type: PartnerType, lang: Locale): string | null {
  const item = usage.items[key];
  if (!item) return null;
  const t = dashboardPartnerMessages(lang);
  const label = limitLabel(key, type, lang);
  if (item.limit === 0 && item.used === 0) return t.notIncluded(label.replace(/ this month$/, ""));
  return item.limit === null
    ? t.noLimit(limitNoun(key, type, item.used, lang), label, formatCount(item.used, lang))
    : usageText(key, type, item.used, item.limit, lang);
}

// Whether a usage line needs the plan's attention: a limit of 0 already reached by the owner alone ("1 of 0 team
// members" on a free plan, where team_size counts the owner, FR-R1 AC2 and AC8) or listings kept after a lapse are over
// the limit, and the card says so with the way to upgrade instead of leaving the figure alone. Null when within it, and
// for a limit of 0 not in use, which the line already says the plan does not include.
export function usageAttention(usage: OrgUsage, key: string): "at_limit" | "over_limit" | null {
  const item = usage.items[key];
  if (!item || (item.limit === 0 && item.used === 0)) return null;
  const { state } = classifyUsage(item.used, item.limit, defaultLocale);
  return state === "at_limit" || state === "over_limit" ? state : null;
}

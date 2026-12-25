import { BlockCard } from "@/components/dashboard/block-card";
import { DateText } from "@/components/dashboard/date-text";
import { Panel } from "@/components/dashboard/panel";
import { PartnerActivity } from "@/components/dashboard/partner-activity";
import { PartnerReviewCard } from "@/components/dashboard/partner-review-card";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { CommitmentGate } from "@/components/organization/commitment-gate";
import type { OrgUsage } from "@/lib/billing/limits";
import { organizationUnread } from "@/lib/dashboard/connections";
import {
  nextActions,
  planUsageKeys,
  usageAttention,
  usageLine,
  type NextActionTarget,
  type PartnerFigures,
} from "@/lib/dashboard/partner-dashboard";
import { planStatusTones } from "@/lib/dashboard/plan-status";
import { segmentOf } from "@/lib/dashboard/segments";
import { getCommitmentBlock } from "@/lib/dal/commitment";
import { getFollowerCount } from "@/lib/dal/connections";
import { getDashboardPlan, type DashboardPlan } from "@/lib/dal/dashboard";
import { getUnreadMessageCounts } from "@/lib/dal/messaging";
import { hasVerifiedTotpFactor } from "@/lib/dal/mfa";
import { getPartnerFigures } from "@/lib/dal/partner-dashboard";
import { getPartnerReview, getReviewOutcome, getReviewTargetDays } from "@/lib/dal/partner-review";
import { isReleased } from "@/lib/dal/release";
import { getOrgUsage } from "@/lib/dal/usage";
import { getAvailabilityRules, getWorkforceListings } from "@/lib/dal/workforce-availability";
import type { Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardEmployerMessages } from "@/lib/i18n/messages/company/dashboard-employer";
import { dashboardPartnerMessages } from "@/lib/i18n/messages/company/dashboard-partner";
import { rich } from "@/lib/i18n/rich";
import { listingFreshness } from "@/lib/workforce/freshness";
import {
  billingPath,
  companyDashboardPath,
  findWorkersPath,
  mfaPath,
  onboardingPath,
  partnerStepPath,
  workforceProfilePath,
  workforceProfilePreviewPath,
} from "@/lib/routes";
import type { PartnerType } from "@/lib/validation/sign-up";
import type { MemberRole } from "@/lib/validation/team";

type PartnerDashboardProps = {
  lang: Locale;
  user: { aal: string };
  organization: { id: string; slug: string; displayName: string; role: MemberRole; type: PartnerType };
};

type Links = Record<NextActionTarget, string>;

// The workforce profile names the reason with the same id, so the next action leads to it.
const COMMITMENT_REASON_ID = "commitment-reason";

function NextActionsCard({
  figures,
  canManage,
  links,
  type,
  lang,
}: {
  figures: PartnerFigures;
  canManage: boolean;
  links: Links;
  type: PartnerType;
  lang: Locale;
}) {
  const t = dashboardPartnerMessages(lang);
  const actions = nextActions(figures, canManage, type, lang);
  return (
    <BlockCard id="next-actions-heading" title={t.nextActions}>
      {actions.length > 0 ? (
        <ul className="grid gap-2">
          {actions.map((action) => (
            <li key={action.id}>
              <TextLink standalone href={links[action.target]}>
                {action.text}
              </TextLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body text-muted-foreground">{canManage ? t.nothingNeedsAttention : t.ownerKeepsUpToDate}</p>
      )}
    </BlockCard>
  );
}

type PlanUsageProps = {
  plan: DashboardPlan;
  usage: OrgUsage;
  usageKeys: readonly string[];
  type: PartnerType;
  billingHref: string | null;
  // Release 2b is on, so a free plan has its responses and submissions paused (FR-R3 AC9).
  paused: boolean;
  lang: Locale;
};

// The plan as one slim line near the top (FR-R3 AC9, FR-R4 AC8): its name and state, every usage figure that org_usage
// counts in a row, the ones at or over their limit or not in the plan marked, and the way to billing for the owner and
// admins. The full detail is on the billing page.
function PlanLine({ plan, usage, usageKeys, type, billingHref, paused, lang }: PlanUsageProps) {
  const t = dashboardPartnerMessages(lang);
  const common = dashboardMessages(lang);
  const free = plan.status === "free";
  const { trialEndsAt } = plan;
  const lines = usageKeys.flatMap((key) => {
    const line = usageLine(usage, key, type, lang);
    return line ? [{ key, line, attention: usageAttention(usage, key) }] : [];
  });
  const flagged = lines.filter(({ attention }) => attention !== null);
  const summary =
    free && paused
      ? t.responsesPaused
      : flagged.length > 0
        ? flagged
            .map(({ line, attention }) => `${line} · ${attention === "over_limit" ? t.overLimit : t.limitReached}`)
            .join(dashboardEmployerMessages(lang).listSeparator)
        : t.withinLimits;
  return (
    <section aria-label={t.planAndUsage} className="grid gap-2 rounded-xl border bg-card px-5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 sm:flex-nowrap">
        <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-body">
          <span className="font-semibold">{free ? common.planStatus.free : plan.planName}</span>
          {free ? null : (
            <StatusBadge status={planStatusTones[plan.status]}>
              <span className="sr-only">{common.status}</span>
              {common.planStatus[plan.status]}
            </StatusBadge>
          )}
          {plan.status === "trialing" && trialEndsAt ? (
            <span className="text-small text-muted-foreground">
              {rich(t.freeMonthEnds, { date: () => <DateText date={trialEndsAt} lang={lang} /> })}
            </span>
          ) : null}
          <span className="text-small text-muted-foreground">· {summary}</span>
        </p>
        {billingHref ? (
          <TextLink standalone href={billingHref} className="shrink-0">
            {free ? common.choosePlan : flagged.length > 0 ? t.upgrade : t.managePlan}
          </TextLink>
        ) : free ? (
          <p className="shrink-0 text-small text-muted-foreground">{t.ownerChoosesPlan}</p>
        ) : null}
      </div>
      <details className="text-small text-muted-foreground">
        <summary className="w-fit cursor-pointer rounded-sm hover:text-foreground">{t.seeUsage}</summary>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2" aria-label={t.usageOfPlan}>
          {lines.map(({ key, line, attention }) => (
            <li key={key} className={attention ? "font-medium text-foreground" : undefined}>
              {line}
              {attention ? ` · ${attention === "over_limit" ? t.overLimit : t.limitReached}` : null}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

// The dashboard of a recruitment or staffing company (FR-R3, FR-R4), release 2a blocks: while release 2b is on, an
// employer-pays commitment not accepted in its current version, with the owner's dialog or who acts (FR-J3 AC4, FR-S4 AC7,
// V52; read quietly, without a skeleton, because most partners hold a current acceptance and the next actions name a
// missing one too); the next actions, the review
// and listing state, the workforce profile, profile views, followers, licences, the team, the available workforce and
// the plan with its usage. Every figure is read from the database on each request and each part loads, fails and
// retries on its own. The pages of spec §30's actions are in the sidebar, so the header repeats none of them. While
// release 2b is on (V55) the blocks fitting job orders or workforce requests with the matching employers, invitations, responses with their decisions (projects) and submissions by stage with their
// outcomes join the figures. While release 2c is on (V75) the partner requests and unread messages (messaging) and the
// matching workers (Find Workers) join them, the unread messages from a read of their own (FR-R3 AC11); until a release
// is on its blocks and actions are absent, not shown as zero. A member sees
// every block but none of the actions of the owner and admins. Owners and admins see the plan once at aal2, as on the
// billing page (FR-A4).
export async function PartnerDashboard({ lang, user, organization }: PartnerDashboardProps) {
  const { id, slug, role, type } = organization;
  const canManage = role !== "member";
  const planLocked = canManage && user.aal !== "aal2";
  const availabilityHref = `${workforceProfilePath(lang, slug)}#availability-heading`;
  const licencesHref = `${workforceProfilePath(lang, slug)}#licences-heading`;
  const billingHref = canManage ? billingPath(lang, slug) : null;
  const links: Links = {
    profile: workforceProfilePath(lang, slug),
    availability: availabilityHref,
    licences: licencesHref,
    onboarding: onboardingPath(lang),
    company: partnerStepPath(lang, "company"),
    commitment: `${workforceProfilePath(lang, slug)}#${COMMITMENT_REASON_ID}`,
  };

  const figures = getPartnerFigures(id);
  const jobOrdersReleased = isReleased("release_job_orders");
  const commitment = jobOrdersReleased.then((released) => (released ? getCommitmentBlock(id) : null));
  const review = Promise.all([getPartnerReview(id), getReviewOutcome(id), getReviewTargetDays()]);
  // The follower count of a listed company (FR-L4 AC11), never who follows; nothing while it is not listed.
  // A failed review read is reported once, by the review card; the followers then show nothing.
  const followers = review.then(
    ([state]) => (state && state.listedAt !== null && state.status !== "declined" ? getFollowerCount(id) : null),
    () => null,
  );
  // The listings as one number: how many, and how many need a confirmation to stay in search (FR-K3); the listings
  // themselves are on the workforce profile.
  const listings = Promise.all([getWorkforceListings(id), getAvailabilityRules()]).then(([rows, rules]) => {
    const at = new Date();
    return { count: rows.length, needConfirming: rows.filter((row) => listingFreshness(row.confirmedAt, at, rules).state !== "fresh").length };
  });
  const [twoStepDone, jobOrders, submissionsOn, messaging] = await Promise.all([
    planLocked ? hasVerifiedTotpFactor(lang) : false,
    jobOrdersReleased,
    isReleased("release_candidate_submissions"),
    isReleased("release_messaging"),
  ]);
  const dashboardHref = companyDashboardPath(lang, segmentOf(type), slug);
  const unread = messaging && !planLocked ? getUnreadMessageCounts().then((counts) => organizationUnread(counts, id)) : null;
  // Read inside the figures, which are not drawn when they fail to load; the failure is then not left unhandled.
  void unread?.catch(() => undefined);
  // The submission pages need both switches, as submissionsReleased says.
  const submissions = jobOrders && submissionsOn;
  const usageKeys = planUsageKeys({ jobOrders, submissions });
  const plan = planLocked ? null : Promise.all([getDashboardPlan(id), getOrgUsage(id, usageKeys)]);

  const recruitment = type === "recruitment_company";
  const t = dashboardPartnerMessages(lang);
  return (
    <div className="grid gap-section">
      <PageHeader
        title={t.questions[type]}
        breadcrumb={
          <p className="text-small font-medium tracking-wide text-muted-foreground uppercase">
            {organization.displayName} · {formsMessages(lang).organizationTypes[type]}
          </p>
        }
      />

      <Panel promise={commitment} errorTitle={t.commitmentNotLoaded} quiet>
        {(value) =>
          value ? (
            <CommitmentGate slug={slug} owner={role === "owner"} commitment={value} reasonId={COMMITMENT_REASON_ID} lang={lang} />
          ) : null
        }
      </Panel>

      <Panel promise={review} errorTitle={t.reviewNotLoaded}>
        {([state, outcome, targetDays]) =>
          state && state.status !== "onboarding" ? (
            <PartnerReviewCard
              lang={lang}
              organization={organization}
              status={state.status}
              wasListed={state.listedAt !== null}
              outcome={outcome}
              targetDays={targetDays}
              canManage={canManage}
            />
          ) : null
        }
      </Panel>

      {plan ? (
        <Panel promise={plan} errorTitle={t.planUsageNotLoaded}>
          {([planValue, usage]) => (
            <PlanLine
              plan={planValue}
              usage={usage}
              usageKeys={usageKeys}
              type={type}
              billingHref={billingHref}
              paused={jobOrders}
              lang={lang}
            />
          )}
        </Panel>
      ) : (
        <Notice tone="info">
          {twoStepDone ? (
            <>
              {t.enterCodeToSeePlan}{" "}
              <TextLink href={mfaPath(lang, dashboardHref)}>{dashboardMessages(lang).enterYourCode}</TextLink>
            </>
          ) : (
            t.ownersSeePlanOnceSetUp
          )}
        </Notice>
      )}

      <Panel promise={figures} errorTitle={t.figuresNotLoaded}>
        {(value) => (
          <>
            {value.profileHidden ? (
              <Notice tone="warning" role="status" className="mb-section">
                {t.profileHidden} <TextLink href={workforceProfilePath(lang, slug)}>{t.seeWhy}</TextLink>
              </Notice>
            ) : null}
            <NextActionsCard figures={value} canManage={canManage} links={links} type={organization.type} lang={lang} />
          </>
        )}
      </Panel>

      <Panel promise={figures} errorTitle={t.figuresNotLoaded} quiet>
        {(value) => (
          <PartnerActivity
            lang={lang}
            slug={slug}
            recruitment={recruitment}
            network={value.network}
            submissionStages={value.submissionStages}
            requests={value.requests}
            matchingWorkers={value.matchingWorkers}
            findWorkersHref={findWorkersPath(lang, slug)}
            unread={messaging ? (unread ? { count: unread } : { lockedHref: mfaPath(lang, dashboardHref) }) : null}
            company={{
              licencesCurrent: value.licencesCurrent,
              licencesExpiring: value.licencesExpiring,
              licencesExpired: value.licencesExpired,
              licencesHref,
              views: !value.profileViewsInPlan
                ? null
                : value.profileViewsFewerThan !== null
                  ? { fewerThan: value.profileViewsFewerThan }
                  : { count: value.profileViews ?? 0 },
              viewsHref: workforceProfilePreviewPath(lang, slug),
              followers,
            }}
            listings={{
              summary: listings,
              href: availabilityHref,
              label: recruitment ? t.capacityListings : t.workforceListings,
              notInPlan: plan ? plan.then(([, usage]) => usage.items.workforce_listings?.limit === 0, () => false) : Promise.resolve(false),
            }}
          />
        )}
      </Panel>

    </div>
  );
}

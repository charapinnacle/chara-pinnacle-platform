import Link from "next/link";
import { Panel } from "@/components/dashboard/panel";
import type { FollowerCount } from "@/lib/connections/access";
import type { MatchingWorkers, PartnerRequests } from "@/lib/dashboard/connections";
import type { NetworkFigures } from "@/lib/dashboard/partner-dashboard";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardConnectionMessages } from "@/lib/i18n/messages/company/dashboard-connections";
import { dashboardPartnerMessages } from "@/lib/i18n/messages/company/dashboard-partner";
import type { SubmissionStatus } from "@/lib/submissions/presentation";
import { invitationsPath, jobOrdersPath, messagesPath, partnerSubmissionsPath, responsesPath } from "@/lib/routes";

type PartnerActivityProps = {
  lang: Locale;
  slug: string;
  recruitment: boolean;
  network: NetworkFigures | null;
  submissionStages: Record<SubmissionStatus, number> | null;
  requests: PartnerRequests | null;
  matchingWorkers: MatchingWorkers | null;
  findWorkersHref: string;
  // Set while messaging is on: the unread count, or where to complete the two-step check that unlocks it.
  unread: { count: Promise<number> } | { lockedHref: string } | null;
  // The company's own figures, always shown: licences, profile views and followers (null while it is not listed).
  company: {
    licencesCurrent: number;
    licencesExpiring: number;
    licencesExpired: number;
    licencesHref: string;
    // Null outside the plan; a small count is shown as "fewer than", never the number (FR-R3 AC10).
    views: { count: number } | { fewerThan: number } | null;
    viewsHref: string;
    followers: Promise<FollowerCount | null>;
  };
  // The available workforce (staffing) or recruiting capacity (recruitment) as one number; notInPlan when the plan has
  // no listings, so the tile says so instead of asking for them.
  listings: {
    summary: Promise<{ count: number; needConfirming: number }>;
    href: string;
    label: string;
    notInPlan: Promise<boolean>;
  };
};

type TileProps = { href: string; count: number | string | null; label: string; hint?: string; lang: Locale };

function Tile({ href, count, label, hint, lang }: TileProps) {
  return (
    <li>
      <Link
        href={href}
        className="grid h-full content-start gap-1 rounded-xl border bg-card p-4 transition-colors outline-none hover:border-foreground/25 hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="text-figure leading-none tabular-nums">{count === null ? "–" : typeof count === "number" ? formatCount(count, lang) : count}</span>{" "}
        <span className="text-small font-medium">{label}</span>
        {hint ? <span className="text-small text-muted-foreground"> {hint}</span> : null}
      </Link>
    </li>
  );
}

// The company's activity as one row of numbers (FR-R3 AC4, AC5, AC7, FR-R4 AC3, AC6, AC9): each number opens the page of
// the sidebar that holds the detail, so the dashboard repeats no page. A feature that is not released has no tile; the
// company's licences, profile views and followers close the row.
export function PartnerActivity({
  lang,
  slug,
  recruitment,
  network,
  submissionStages,
  requests,
  matchingWorkers,
  findWorkersHref,
  unread,
  company,
  listings,
}: PartnerActivityProps) {
  const responses = network
    ? network.responsesOpen + network.responsesShortlisted + network.responsesSelected + network.responsesDeclined
    : 0;
  const submitted = submissionStages ? Object.values(submissionStages).reduce((sum, n) => sum + n, 0) : 0;
  const t = dashboardPartnerMessages(lang);
  const connections = dashboardConnectionMessages(lang);
  return (
    <section aria-labelledby="activity-heading" className="grid gap-4">
      <h2 id="activity-heading" className="text-h2">
        {t.yourActivity}
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {network ? (
          <>
            <Tile
              href={jobOrdersPath(lang, slug)}
              count={network.fittingJobOrders}
              label={recruitment ? t.fittingJobOrders : t.workforceRequests}
              hint={network.matchingEmployers > 0 ? t.fromEmployers(network.matchingEmployers) : undefined}
              lang={lang}
            />
            <Tile href={invitationsPath(lang, slug)} count={network.invitationsAwaiting} label={t.invitationsWaiting} lang={lang} />
            <Tile
              href={responsesPath(lang, slug)}
              count={responses}
              label={t.responses}
              hint={
                network.responsesShortlisted + network.responsesSelected > 0
                  ? t.shortlistedSelected(network.responsesShortlisted, network.responsesSelected)
                  : undefined
              }
              lang={lang}
            />
          </>
        ) : null}
        {submissionStages ? (
          <Tile
            href={partnerSubmissionsPath(lang, slug)}
            count={submitted}
            label={t.candidatesSubmitted}
            hint={submissionStages.hired > 0 ? t.hired(submissionStages.hired) : undefined}
            lang={lang}
          />
        ) : null}
        {requests ? (
          <Tile
            href={messagesPath(lang, slug, { context: "inquiry" })}
            count={requests.total}
            label={t.partnerRequestsWaiting}
            lang={lang}
          />
        ) : null}
        {unread && "lockedHref" in unread ? (
          <Tile
            href={unread.lockedHref}
            count={null}
            label={connections.unreadMessages}
            hint={dashboardMessages(lang).completeTwoStepCheck}
            lang={lang}
          />
        ) : unread ? (
          <Panel promise={unread.count} errorTitle={t.unreadNotLoaded} quiet>
            {(count) => <Tile href={messagesPath(lang, slug)} count={count} label={connections.unreadMessages} lang={lang} />}
          </Panel>
        ) : null}
        {matchingWorkers ? (
          <Tile
            href={findWorkersHref}
            count={matchingWorkers.kind === "count" ? matchingWorkers.count : null}
            label={connections.matchingWorkers}
            hint={
              matchingWorkers.kind === "suppressed"
                ? t.fewerThanMatch(matchingWorkers.fewerThan)
                : matchingWorkers.kind === "unavailable"
                  ? connections.unavailable[matchingWorkers.reason]
                  : undefined
            }
            lang={lang}
          />
        ) : null}
        <Panel promise={Promise.all([listings.summary, listings.notInPlan])} errorTitle={t.listingsNotLoaded} quiet>
          {([summary, notInPlan]) => (
            <Tile
              href={listings.href}
              count={summary.count}
              label={listings.label}
              hint={
                summary.needConfirming > 0
                  ? t.needConfirming(summary.needConfirming)
                  : summary.count === 0 && notInPlan
                    ? t.notInPlan
                    : undefined
              }
              lang={lang}
            />
          )}
        </Panel>
        <Tile
          href={company.licencesHref}
          count={company.licencesCurrent}
          label={t.currentLicences(company.licencesCurrent)}
          hint={
            company.licencesExpired > 0
              ? t.expired(company.licencesExpired)
              : company.licencesExpiring > 0
                ? t.expiresSoon(company.licencesExpiring)
                : undefined
          }
          lang={lang}
        />
        <Tile
          href={company.viewsHref}
          count={company.views === null ? null : "count" in company.views ? company.views.count : `<${formatCount(company.views.fewerThan, lang)}`}
          label={t.profileViews}
          hint={company.views === null ? t.notInPlan : undefined}
          lang={lang}
        />
        <Panel promise={company.followers} errorTitle={t.followersNotLoaded} quiet>
          {(followers) =>
            followers ? (
              <Tile
                href={company.viewsHref}
                count={"count" in followers ? followers.count : `<${formatCount(followers.fewerThan, lang)}`}
                label={t.followers}
                lang={lang}
              />
            ) : null
          }
        </Panel>
      </ul>
    </section>
  );
}

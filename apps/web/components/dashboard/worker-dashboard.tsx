import { AvailabilityCard } from "@/components/dashboard/availability-card";
import { FindWorkersCard } from "@/components/dashboard/find-workers-card";
import { Panel } from "@/components/dashboard/panel";
import { RecentApplications } from "@/components/dashboard/recent-applications";
import { StageTable } from "@/components/dashboard/stage-table";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { DocumentReminders } from "@/components/documents/document-reminders";
import { EmptyState } from "@/components/feedback/empty-state";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { CompletenessCard } from "@/components/passport/completeness-card";
import { getMyStageCounts, getRecentApplications } from "@/lib/dal/applications";
import type { DocumentReminder } from "@/lib/dal/documents";
import type { Passport } from "@/lib/dal/passport";
import { countFollowedCompanies } from "@/lib/dal/connections";
import { getMyContactRequestCounts } from "@/lib/dal/contact-requests";
import { listMySubmissionRequests } from "@/lib/dal/submissions";
import { countSavedJobs } from "@/lib/dal/saved-jobs";
import { getMyCard } from "@/lib/dal/worker-visibility";
import { sumOf } from "@/lib/dashboard/stage-counts";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardWorkerMessages } from "@/lib/i18n/messages/company/dashboard-worker";
import { savedPath } from "@/lib/jobs/saved";
import type { Completeness } from "@/lib/passport/completeness";
import { applicationsPath, followingPath, submissionsPath } from "@/lib/routes";

type WorkerDashboardProps = {
  lang: Locale;
  completeness: Completeness;
  availability: Passport["availability"];
  availableFrom: Passport["availableFrom"];
  reminders: DocumentReminder[];
  today: string;
  // Release 2a is on: the companies the candidate follows are counted (FR-L4 AC10).
  network: boolean;
  // Release 2c is on: the state of the Find Workers card is shown (FR-Q1 AC10).
  findWorkers: boolean;
  // Candidate submissions are released: the requests of partners waiting for an answer are counted (FR-O4).
  submissions: boolean;
};

// The first step of a candidate who has not applied yet: the occupation when it is missing (an application needs it),
// otherwise the search.
function FirstApplication({ lang, completeness }: { lang: Locale; completeness: Completeness }) {
  const t = dashboardWorkerMessages(lang);
  const occupationMissing = completeness.items.some((item) => item.key === "occupation" && !item.done);
  return occupationMissing ? (
    <EmptyState title={t.noApplicationsYet} description={t.addOccupationFirst}>
      <LinkButton href={`/${lang}/passport#occupation`}>{t.completePassport}</LinkButton>
    </EmptyState>
  ) : (
    <EmptyState title={t.noApplicationsYet} description={t.passportReady}>
      <LinkButton href={`/${lang}/jobs`}>{t.browseVacancies}</LinkButton>
    </EmptyState>
  );
}

type Stages = ReturnType<typeof getMyStageCounts>;

// The three latest changes and the stages, each counted once, or the first step when there is no application yet.
function WorkerApplications({ lang, completeness, stages }: { lang: Locale; completeness: Completeness; stages: Stages }) {
  const t = dashboardWorkerMessages(lang);
  const now = new Date();
  return (
    <Panel promise={Promise.all([stages, getRecentApplications()])} errorTitle={t.applicationsNotLoaded}>
      {([totals, applications]) =>
        applications.length === 0 ? (
          <FirstApplication lang={lang} completeness={completeness} />
        ) : (
          <div className="animate-stagger grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 xl:col-span-8">
              <RecentApplications lang={lang} applications={applications} now={now} />
            </div>
            <div className="lg:col-span-5 xl:col-span-4">
              <StageTable
                id="my-stages-heading"
                title={t.applicationsByStage}
                countLabel={t.applications}
                totals={totals}
                total={sumOf(totals)}
                hrefFor={(stage) => applicationsPath(lang, { stage })}
                lang={lang}
              />
            </div>
          </div>
        )
      }
    </Panel>
  );
}

// The candidate's dashboard (UX-03): the passport and its next step, when they can start, the saved jobs and the latest
// applications with their stages. Each read shows its own skeleton or error; nothing here is stored.
export function WorkerDashboard({ lang, completeness, availability, availableFrom, reminders, today, network, findWorkers, submissions }: WorkerDashboardProps) {
  const stages = getMyStageCounts();
  const t = dashboardWorkerMessages(lang);

  return (
    <div className="grid gap-section">
      <PageHeader
        title={dashboardMessages(lang).title}
        actions={
          <div className="flex flex-wrap gap-3">
            <LinkButton href={`/${lang}/jobs`} size="default">
              {t.searchJobs}
            </LinkButton>
            <LinkButton href={`/${lang}/passport`} variant="secondary" size="default">
              {t.updatePassport}
            </LinkButton>
            <LinkButton href={`/${lang}/passport#skills`} variant="secondary" size="default">
              {t.addSkills}
            </LinkButton>
          </div>
        }
      />
      <div className="animate-stagger grid items-start gap-6 lg:grid-cols-12">
        <Section id="passport-strength" title={t.profileCompletion} className="lg:col-span-7 xl:col-span-8">
          <CompletenessCard lang={lang} completeness={completeness} />
        </Section>
        <div className="grid gap-6 lg:col-span-5 xl:col-span-4">
          <AvailabilityCard lang={lang} availability={availability} availableFrom={availableFrom} />
          {findWorkers ? (
            <Panel promise={getMyCard()} errorTitle={t.findWorkersCardNotLoaded}>
              {(card) => (card ? <FindWorkersCard lang={lang} card={card} requests={getMyContactRequestCounts()} /> : null)}
            </Panel>
          ) : null}
          {submissions ? (
            <Panel promise={listMySubmissionRequests()} errorTitle={t.submissionRequestsNotCounted}>
              {(requests) => (
                <SummaryCard
                  label={t.submissionRequests}
                  hint={t.waitingForYourAnswer}
                  value={requests.length}
                  href={submissionsPath(lang)}
                  lang={lang}
                />
              )}
            </Panel>
          ) : null}
          <Panel promise={countSavedJobs()} errorTitle={t.savedJobsNotCounted}>
            {(count) => <SummaryCard label={t.savedJobs} value={count} href={savedPath(lang)} lang={lang} />}
          </Panel>
          {network ? (
            <Panel promise={countFollowedCompanies()} errorTitle={t.followedNotCounted}>
              {(count) => <SummaryCard label={t.followedCompanies} value={count} href={followingPath(lang)} lang={lang} />}
            </Panel>
          ) : null}
          <DocumentReminders lang={lang} reminders={reminders} today={today} />
        </div>
      </div>
      <WorkerApplications lang={lang} completeness={completeness} stages={stages} />
    </div>
  );
}

import { Suspense } from "react";
import { EmployerRequestsCard, MatchingWorkersCard, UnreadMessagesCard } from "@/components/dashboard/connection-blocks";
import {
  EmployerSubmissionsCard,
  FollowedCompaniesCard,
  PartnersCard,
  RequirementsCard,
  ResponsesWaitingCard,
  SavedPartnersCard,
} from "@/components/dashboard/employer-network-blocks";
import { Panel } from "@/components/dashboard/panel";
import { PlanAlerts } from "@/components/dashboard/plan-alerts";
import { PlanCard } from "@/components/dashboard/plan-card";
import { StageTable } from "@/components/dashboard/stage-table";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { GuidedSteps } from "@/components/organization/guided-steps";
import { RequirementUsage } from "@/components/requirements/requirement-usage";
import { organizationUnread } from "@/lib/dashboard/connections";
import { getFirstSteps, startDashboardLoad } from "@/lib/dal/dashboard";
import { getEmployerNetwork } from "@/lib/dal/employer-network";
import { getUnreadMessageCounts } from "@/lib/dal/messaging";
import { getUsagePrompts } from "@/lib/dal/usage";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardConnectionMessages } from "@/lib/i18n/messages/company/dashboard-connections";
import { dashboardEmployerMessages } from "@/lib/i18n/messages/company/dashboard-employer";
import { RECRUITMENT_DIRECTORY_PATH } from "@/lib/public/navigation";
import { ACTIVE_REQUIREMENTS } from "@/lib/requirements/limits";
import { applicantsPath, billingPath, charaMatchPath, findWorkersPath, jobsPath, organizationProfilePath, requirementsPath } from "@/lib/routes";
import type { MemberRole } from "@/lib/validation/team";

type EmployerDashboardProps = {
  lang: Locale;
  organization: { id: string; slug: string; displayName: string; role: MemberRole };
  twoStepDone: boolean;
  // Release 2a is on: the partner network part shows, with the saved partners and followed companies (FR-L4 AC10, FR-R5).
  network: boolean;
  // Release 2b is on: the workforce requirements are linked (FR-M1, SOP step Start).
  requirements: boolean;
  // Find Workers is released: the search is linked (FR-Q2 SOP step Open).
  findWorkers?: boolean;
  // Messaging is released: the unread messages and the inquiries and workforce requests are shown (FR-R5, release 2c).
  messaging?: boolean;
  // CHARA Match is released: the partner network part links to it (section 9.3).
  charaMatch?: boolean;
};

async function NoVacanciesYet({ empty, lang, slug, role }: { empty: Promise<boolean>; lang: Locale; slug: string; role: MemberRole }) {
  if (!(await empty)) return null;
  const t = dashboardEmployerMessages(lang);
  if (role === "member") return <EmptyState title={t.noVacanciesYet} description={t.ownerCreatesVacancies} />;
  return (
    <EmptyState title={t.nothingHereYet} description={t.publishVacancy}>
      <LinkButton href={`${jobsPath(lang, slug)}/new`}>{t.createFirstVacancy}</LinkButton>
    </EmptyState>
  );
}

type Loads = ReturnType<typeof startDashboardLoad>;

// The two figures, each linked to the list it counts (FR-E5 AC1, AC2).
function EmployerFigures({ lang, slug, loads }: { lang: Locale; slug: string; loads: Pick<Loads, "vacancies" | "applications"> }) {
  const t = dashboardEmployerMessages(lang);
  return (
    <div className="animate-stagger grid gap-4 sm:grid-cols-2">
      <Panel promise={loads.vacancies} errorTitle={t.activeJobsNotCounted}>
        {({ open }) => <SummaryCard label={t.activeJobs} value={open} href={jobsPath(lang, slug, { status: "open" })} lang={lang} />}
      </Panel>
      <Panel promise={loads.applications} errorTitle={t.newApplicationsNotCounted}>
        {({ recent }) => (
          <SummaryCard
            label={t.newApplications}
            hint={t.inLast7Days}
            value={recent}
            href={applicantsPath(lang, slug, { sort: "applied", dir: "desc" })}
            lang={lang}
          />
        )}
      </Panel>
    </div>
  );
}

type PartnerNetworkProps = {
  lang: Locale;
  organizationId: string;
  slug: string;
  canManage: boolean;
  requirements: boolean;
  messaging: boolean;
  charaMatch: boolean;
};

// "Who can help me fill my workforce requirement?" (spec §30, FR-R5) after the Phase 1 blocks (AC2): one read for every
// figure of the partner network, so its failure leaves the hiring figures in place (AC10). The blocks of release 2b come
// only with job orders and the submitted candidates only with candidate submissions (AC7). Release 2c adds the
// inquiries and workforce requests and the unread messages with messaging, the latter from a read of their own, and the
// matching workers with Find Workers (AC5, AC6). With CHARA Match released, the header links to it (section 9.3).
function PartnerNetwork({ lang, organizationId, slug, canManage, requirements, messaging, charaMatch }: PartnerNetworkProps) {
  const t = dashboardEmployerMessages(lang);
  const findPartnersHref = `/${lang}/${RECRUITMENT_DIRECTORY_PATH}`;
  const unread = messaging ? getUnreadMessageCounts().then((counts) => organizationUnread(counts, organizationId)) : null;
  // Read inside the network figures, which are not drawn when they fail to load; the failure is then not left unhandled.
  void unread?.catch(() => undefined);
  return (
    <section aria-labelledby="network-heading" className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 id="network-heading" className="text-h2">
          {t.networkQuestion}
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {requirements && canManage ? (
            <TextLink standalone href={`${requirementsPath(lang, slug)}/new`}>
              {t.postWorkforceRequirement}
            </TextLink>
          ) : null}
          {charaMatch ? (
            <TextLink standalone href={charaMatchPath(lang, slug)}>
              CHARA Match
            </TextLink>
          ) : null}
          <TextLink standalone href={findPartnersHref}>
            {dashboardConnectionMessages(lang).findPartners}
          </TextLink>
        </div>
      </div>
      <Panel promise={getEmployerNetwork(organizationId)} errorTitle={t.networkNotLoaded}>
        {(value) => (
          <div className="animate-stagger grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {value.requirements ? (
              <>
                <RequirementsCard figures={value.requirements} lang={lang} slug={slug} canManage={canManage} />
                <ResponsesWaitingCard figures={value.requirements} lang={lang} slug={slug} />
                <PartnersCard figures={value.requirements} findPartnersHref={findPartnersHref} lang={lang} />
              </>
            ) : null}
            {value.submissionStages ? <EmployerSubmissionsCard stages={value.submissionStages} lang={lang} slug={slug} /> : null}
            {value.requests ? (
              <EmployerRequestsCard requests={value.requests} lang={lang} slug={slug} findPartnersHref={findPartnersHref} />
            ) : null}
            {unread ? (
              <Panel promise={unread} errorTitle={t.unreadNotLoaded}>
                {(count) => <UnreadMessagesCard unread={count} lang={lang} slug={slug} lockedHref={null} />}
              </Panel>
            ) : null}
            {value.matchingWorkers ? (
              <MatchingWorkersCard
                value={value.matchingWorkers}
                audience="employer"
                findWorkersHref={findWorkersPath(lang, slug)}
                billingHref={canManage ? billingPath(lang, slug) : null}
                lang={lang}
              />
            ) : null}
            <SavedPartnersCard count={value.savedPartners} findPartnersHref={findPartnersHref} lang={lang} slug={slug} />
            <FollowedCompaniesCard count={value.followedCompanies} findPartnersHref={findPartnersHref} lang={lang} />
          </div>
        )}
      </Panel>
    </section>
  );
}

// The summary of the hiring of one organisation for a member, or for an owner or admin at aal2. The reads start together;
// each part shows its own when it is ready, or its own error. An owner or admin also sees the first steps until they are
// all done. The stage counts are shown once, in the table of the applications.
export function EmployerDashboard({
  lang,
  organization,
  twoStepDone,
  network,
  requirements,
  findWorkers = false,
  messaging = false,
  charaMatch = false,
}: EmployerDashboardProps) {
  const { slug, role } = organization;
  const { applications, vacancies, plan, empty } = startDashboardLoad(organization.id);
  const manager = role !== "member";
  const firstSteps = manager ? getFirstSteps(organization.id) : null;
  const billingHref = manager ? billingPath(lang, slug) : null;
  const requirementUsage = requirements ? getUsagePrompts(organization.id, "employer", [ACTIVE_REQUIREMENTS], lang) : null;
  // Read inside the plan card, which is not drawn when the plan fails to load; the failure is then not left unhandled.
  void requirementUsage?.catch(() => undefined);
  const now = new Date();
  const t = dashboardEmployerMessages(lang);

  return (
    <div className="grid gap-section">
      <PageHeader
        title={dashboardMessages(lang).title}
        actions={
          manager || requirements || findWorkers ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {requirements ? (
                <TextLink standalone href={requirementsPath(lang, slug)}>
                  {t.workforceRequirements}
                </TextLink>
              ) : null}
              {findWorkers ? (
                <TextLink standalone href={findWorkersPath(lang, slug)}>
                  {dashboardConnectionMessages(lang).findWorkers}
                </TextLink>
              ) : null}
              {manager ? (
                <>
                  <TextLink standalone href={organizationProfilePath(lang, slug)}>
                    {t.companyProfile}
                  </TextLink>
                  <TextLink standalone href={billingPath(lang, slug)}>
                    {t.billing}
                  </TextLink>
                  <LinkButton href={`${jobsPath(lang, slug)}/new`} size="default">
                    {t.postJob}
                  </LinkButton>
                </>
              ) : null}
            </div>
          ) : null
        }
      />

      <Panel promise={plan} errorTitle={t.planNotLoaded} quiet>
        {(value) => <PlanAlerts plan={value} now={now} slug={slug} billingHref={billingHref} lang={lang} />}
      </Panel>

      <EmployerFigures lang={lang} slug={slug} loads={{ applications, vacancies }} />

      <Panel promise={plan} errorTitle={t.planNotLoaded}>
        {(value) => (
          <PlanCard plan={value} now={now} billingHref={billingHref} lang={lang}>
            {requirementUsage ? (
              <Panel promise={requirementUsage} errorTitle={t.openRequirementsNotCounted}>
                {(prompts) => (
                  <RequirementUsage
                    organizationId={organization.id}
                    prompt={prompts[ACTIVE_REQUIREMENTS]}
                    billingHref={billingPath(lang, slug)}
                    canUpgrade={manager}
                    lang={lang}
                  />
                )}
              </Panel>
            ) : null}
          </PlanCard>
        )}
      </Panel>

      <div className="animate-stagger grid items-start gap-6 lg:grid-cols-12">
        <div className="grid gap-6 lg:col-span-7 xl:col-span-8">
          <Suspense fallback={null}>
            <NoVacanciesYet empty={empty} lang={lang} slug={slug} role={role} />
          </Suspense>
          <Panel promise={applications} errorTitle={t.applicantsByStageNotCounted}>
            {(value) => (
              <StageTable
                id="stage-heading"
                title={t.applications}
                countLabel={t.applicants}
                totals={value.byStage}
                total={value.total}
                hrefFor={(stage) => applicantsPath(lang, slug, { stage })}
                lang={lang}
              />
            )}
          </Panel>
        </div>
        {firstSteps ? (
          <div className="lg:col-span-5 xl:col-span-4">
            <Panel promise={firstSteps} errorTitle={t.firstStepsNotLoaded}>
              {(steps) =>
                twoStepDone && steps.vacancyPublished && steps.teamInvited && steps.planChosen ? null : (
                  <GuidedSteps lang={lang} organizationSlug={slug} twoStepDone={twoStepDone} steps={steps} />
                )
              }
            </Panel>
          </div>
        ) : null}
      </div>

      {network ? (
        <PartnerNetwork
          lang={lang}
          organizationId={organization.id}
          slug={slug}
          canManage={manager}
          requirements={requirements}
          messaging={messaging}
          charaMatch={charaMatch}
        />
      ) : null}
    </div>
  );
}

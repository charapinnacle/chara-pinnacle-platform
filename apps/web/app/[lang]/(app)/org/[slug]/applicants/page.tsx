import { TabLinks } from "@/components/layout/tab-links";
import { Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ApplicantTable } from "@/components/applicants/applicant-table";
import { Board } from "@/components/applicants/board";
import { BulkSelection } from "@/components/applicants/bulk-selection";
import { BulkToolbar } from "@/components/applicants/bulk-toolbar";
import { ExportButton } from "@/components/applicants/export-button";
import { ReadOnlyButton } from "@/components/applicants/read-only-button";
import { ShortlistingUpgrade } from "@/components/applicants/shortlisting-upgrade";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { StageFilter } from "@/components/applications/stage-filter";
import { ReadOnlyPlanNotice } from "@/components/billing/read-only-plan";
import { EmptyState } from "@/components/feedback/empty-state";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import {
  APPLICANTS_PAGE_SIZE,
  getApplicantAccess,
  listApplicants,
  listBoard,
} from "@/lib/dal/applicant-list";
import { formerCandidate } from "@/lib/applications/presentation";
import { getJob, isSubscriptionEnded } from "@/lib/dal/hiring";
import { getRequirement } from "@/lib/dal/requirements";
import { submissionsReleased } from "@/lib/dal/submissions";
import { organizationCrumb } from "@/lib/app/navigation";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import {
  applicantsExportPath,
  applicantsPath,
  billingPath,
  homePath,
  jobPath,
  jobsPath,
  requirementPath,
  requirementsPath,
  submissionPipelinePath,
} from "@/lib/routes";
import { parseApplicantListParams } from "@/lib/validation/applicant-list";
import { parseSubmissionListParams } from "@/lib/validation/submission-pipeline";
import { SubmissionPipelineView } from "@/components/submissions/submission-pipeline-view";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/applicants">): Promise<Metadata> {
  return { title: applicantsMessages((await params).lang).title, robots: { index: false } };
}

// The list and the board of the applicants of one vacancy, or the list of all the vacancies of the organization. The
// address holds the whole state (vacancy, view, sort, stage, page), and every value is checked before it is used. A
// candidate is sent to their own home whatever the address; a member of another organization gets the page of an unknown
// slug. While candidate submissions are released, the source filter switches to the candidates partners submitted
// (FR-O5): of every requirement (?source=submissions) or of one (?requirement=), in the same stages, list and board.
export default async function ApplicantsPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/applicants">) {
  const [{ lang: path, slug }, query] = await Promise.all([params, searchParams]);
  const lang = asLocale(path);
  const t = applicantsMessages(lang);
  const user = await requireUser(lang);
  if (user.accountKind === "worker") redirect(homePath(lang, user.accountKind));
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization />;

  const parsed = parseApplicantListParams(query);
  const [access, job] = await Promise.all([
    getApplicantAccess(organization.id),
    parsed.job ? getJob(organization.id, parsed.job) : null,
  ]);
  if (!access || (parsed.job && !job)) notFound();

  const pipeline = (await submissionsReleased()) ? parseSubmissionListParams(query) : null;
  const frozen = access.stageChangeBlocked !== null;
  const ended = frozen && (await isSubscriptionEnded(organization.id));
  const frozenNotice = frozen ? (
    <ReadOnlyPlanNotice lang={lang} ended={ended} billingHref={organization.role === "member" ? null : billingPath(lang, slug)} otherwise={t.frozen} />
  ) : null;
  const sourceNav = pipeline && !parsed.job ? (
    <TabLinks
      label={t.source}
      items={(["direct", "submissions"] as const).map((source) => ({
        key: source,
        href: source === "direct" ? applicantsPath(lang, slug) : submissionPipelinePath(lang, slug),
        label: source === "direct" ? t.directApplications : t.partnerSubmissions,
        current: pipeline.source === source,
      }))}
    />
  ) : null;

  if (pipeline?.source === "submissions" && !parsed.job) {
    const requirement = pipeline.requirement ? await getRequirement(organization.id, pipeline.requirement) : null;
    if (pipeline.requirement && !requirement) notFound();
    return (
      <div className="grid w-full gap-section">
        <PageHeader
          title={t.title}
          description={
            requirement ? (
              <TextLink href={requirementPath(lang, slug, requirement.id)}>{requirement.title}</TextLink>
            ) : (
              t.submittedForRequirements(organization.displayName)
            )
          }
          breadcrumb={
            <Breadcrumbs
              items={[
                organizationCrumb(lang, organization),
                ...(requirement
                  ? [
                      { label: t.workforceRequirements, href: requirementsPath(lang, slug) },
                      { label: requirement.title, href: requirementPath(lang, slug, requirement.id) },
                    ]
                  : []),
                { label: t.title },
              ]}
            />
          }
        />
        {frozenNotice}
        {sourceNav}
        {requirement ? (
          <TabLinks
            label={t.view}
            items={(["list", "board"] as const).map((view) => ({
              key: view,
              href: submissionPipelinePath(lang, slug, { requirement: requirement.id, view, stage: view === "list" ? pipeline.stage : null }),
              label: view === "list" ? t.list : t.board,
              current: pipeline.view === view,
            }))}
          />
        ) : null}
        <SubmissionPipelineView
          lang={lang}
          slug={slug}
          organizationId={organization.id}
          params={pipeline}
          frozen={frozen}
          shortlisting={access.shortlistingAvailable}
          noteMaxChars={access.noteMaxChars}
        />
      </div>
    );
  }

  const board = parsed.view === "board" && parsed.job ? { jobId: parsed.job, columns: await listBoard(organization.id, parsed.job) } : null;
  const list = board ? null : await listApplicants(organization.id, parsed);
  const total = board ? board.columns.reduce((sum, column) => sum + column.total, 0) : (list?.total ?? 0);
  const empty = total === 0 && (board !== null || parsed.stage === null);
  const withoutStage = { ...parsed, stage: null, page: 1 };
  const kept = Object.fromEntries(new URL(applicantsPath(lang, slug, withoutStage), "http://localhost").searchParams);
  const visibleRows = board ? board.columns.flatMap((column) => column.rows) : (list?.rows ?? []);
  const shortlistable = visibleRows.some((row) => row.status === "applied" || row.status === "viewed");
  const bulkRows = frozen || empty ? null : visibleRows.map((row) => ({ id: row.id, name: row.candidateName ?? formerCandidate(lang), status: row.status }));
  const lastPage = list ? Math.max(1, Math.ceil(list.total / APPLICANTS_PAGE_SIZE)) : 1;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={
          job ? <TextLink href={jobPath(lang, slug, job.id)}>{job.title}</TextLink> : t.allVacanciesOf(organization.displayName)
        }
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              ...(job ? [{ label: t.vacancies, href: jobsPath(lang, slug) }, { label: job.title, href: jobPath(lang, slug, job.id) }] : []),
              { label: t.title },
            ]}
          />
        }
      />

      {frozenNotice}
      {sourceNav}

      {!frozen && shortlistable && !access.shortlistingAvailable ? (
        <ShortlistingUpgrade lang={lang} role={organization.role} billingHref={billingPath(lang, slug)} />
      ) : null}

      {parsed.job ? (
        <TabLinks
          label={t.view}
          items={(["list", "board"] as const).map((view) => ({
            key: view,
            href: applicantsPath(lang, slug, { job: parsed.job, view, stage: view === "list" ? parsed.stage : null }),
            label: view === "list" ? t.list : t.board,
            current: parsed.view === view,
          }))}
        />
      ) : null}

      <BulkSelection key={JSON.stringify(parsed)} rows={bulkRows}>
        {bulkRows ? <BulkToolbar slug={slug} shortlisting={access.shortlistingAvailable} noteMaxChars={access.noteMaxChars} /> : null}
        {frozen && !empty ? (
          <div>
            <ReadOnlyButton className="w-full sm:w-auto">{t.changeStageOfSelected}</ReadOnlyButton>
          </div>
        ) : null}
        {empty ? (
          <EmptyState icon={Users} title={t.noApplicationsYet} description={t.applicationsAppearHere}>
            <TextLink standalone href={job ? jobPath(lang, slug, job.id) : jobsPath(lang, slug)}>
              {job ? t.backToVacancy : t.backToVacancies}
            </TextLink>
          </EmptyState>
        ) : board ? (
          <Board
            lang={lang}
            slug={slug}
            jobId={board.jobId}
            columns={board.columns}
            frozen={frozen}
            shortlisting={access.shortlistingAvailable}
            noteMaxChars={access.noteMaxChars}
          />
        ) : list ? (
          <div className="grid gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <StageFilter basePath={applicantsPath(lang, slug, withoutStage)} stage={parsed.stage} />
              {parsed.job ? (
                <ExportButton
                  action={applicantsExportPath(lang, slug)}
                  fields={{ job: parsed.job, stage: parsed.stage ?? "" }}
                  disabled={!access.csvExportAvailable}
                  hint={access.csvExportAvailable || frozen ? null : t.csvNotInPlan}
                />
              ) : null}
            </div>
            {list.rows.length === 0 ? (
              <EmptyState icon={Users} title={t.noApplicantsMatch}>
                <form action={applicantsPath(lang, slug)}>
                  {Object.entries(kept).map(([name, value]) => (
                    <input key={name} type="hidden" name={name} value={value} />
                  ))}
                  <FormButton type="submit" variant="secondary" className="w-auto">
                    {t.clearFilter}
                  </FormButton>
                </form>
              </EmptyState>
            ) : (
              <ApplicantTable lang={lang} slug={slug} rows={list.rows} params={parsed} selectable={bulkRows !== null} />
            )}
            {lastPage > 1 ? (
              <nav aria-label={t.pagination} className="flex flex-wrap items-center gap-x-6">
                {list.page > 1 ? (
                  <TextLink standalone rel="prev" href={applicantsPath(lang, slug, { ...parsed, page: list.page - 1 })}>
                    {t.previousPage}
                  </TextLink>
                ) : null}
                <span className="text-body text-muted-foreground">{t.pageOf(list.page, lastPage)}</span>
                {list.page < lastPage ? (
                  <TextLink standalone rel="next" href={applicantsPath(lang, slug, { ...parsed, page: list.page + 1 })}>
                    {t.nextPage}
                  </TextLink>
                ) : null}
              </nav>
            ) : null}
          </div>
        ) : null}
      </BulkSelection>
    </div>
  );
}

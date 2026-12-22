import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { COMPLAINTS_SLUG, LegalLink, TextLink } from "@/components/forms/text-link";
import { Notice } from "@/components/forms/notice";
import { JobStatusActions } from "@/components/jobs/job-status-actions";
import { VacancyView } from "@/components/jobs/vacancy-view";
import { organizationCrumb } from "@/lib/app/navigation";
import { vacancyDecisionId } from "@/lib/dal/appeals";
import { countApplicationsInProgress, getJob } from "@/lib/dal/hiring";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobPagesMessages } from "@/lib/i18n/messages/company/jobs-pages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { rich } from "@/lib/i18n/rich";
import { CITY_PLACEHOLDER, cityBeforePublishing, isEditable, jobStatusActions, staleOpenText } from "@/lib/jobs/lifecycle";
import { appealPath, applicantsPath, billingPath, jobPath, jobsPath } from "@/lib/routes";
import { jobDateText, jobStatusText } from "@/lib/jobs/presentation";
import { jobIdSchema } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]">): Promise<Metadata> {
  const { lang } = await params;
  return { title: jobPagesMessages(lang).vacancy, robots: { index: false } };
}

export default async function JobPage({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]">) {
  const { lang: pageLang, slug, id } = await params;
  const lang = asLocale(pageLang);
  const t = jobPagesMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization title={t.vacancy} subject="vacancies" />;
  const parsedId = jobIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const job = await getJob(organization.id, parsedId.data);
  if (!job) notFound();
  const manager = organization.role !== "member";
  // Only the Close and Mark as filled dialogs show the count, so it is read only when one of them is offered.
  const inProgress =
    manager && jobStatusActions(lang)[job.status].some((action) => action.confirm)
      ? await countApplicationsInProgress(job.id)
      : 0;
  const applicantsHref = applicantsPath(lang, slug, { job: job.id });
  const decisionId = job.moderationState === "hidden" ? await vacancyDecisionId(job.id) : null;

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <Breadcrumbs
        items={[organizationCrumb(lang, organization), { label: t.vacancies, href: jobsPath(lang, slug) }, { label: job.title }]}
      />
      <Notice tone="info" role="status">
        {jobStatusText(job.status, job.moderationState, lang)}
        {job.staleOpen ? ` · ${staleOpenText(lang)}` : ""}
        {` · ${jobDateText(job, lang)}`}
      </Notice>
      {job.moderationState === "hidden" ? (
        <Notice tone="info" role="status">
          {t.hidden}{" "}
          {decisionId === null ? (
            rich(t.appealRoute, {
              link: (chunk) => (
                <LegalLink lang={lang} slug={COMPLAINTS_SLUG} newTabLabel={formsMessages(lang).opensInNewTab}>
                  {chunk}
                </LegalLink>
              ),
            })
          ) : (
            <TextLink href={appealPath(lang, decisionId)}>{t.seeDecision}</TextLink>
          )}
        </Notice>
      ) : null}
      {manager && job.status === "draft" && job.city === CITY_PLACEHOLDER ? (
        <Notice tone="warning" role="status">
          {cityBeforePublishing(lang)} <TextLink href={`${jobPath(lang, slug, job.id)}/edit`}>{t.editTheVacancy}</TextLink>
        </Notice>
      ) : null}
      {manager ? (
        <JobStatusActions
          slug={slug}
          jobId={job.id}
          status={job.status}
          billingHref={billingPath(lang, slug)}
          inProgress={inProgress}
          applicantsHref={applicantsHref}
        />
      ) : null}
      <VacancyView job={job} lang={lang} />
      <div className="flex flex-wrap gap-3">
        {manager && isEditable(job.status) ? (
          <LinkButton href={`${jobPath(lang, slug, job.id)}/edit`} variant="secondary" size="default">
            {t.editVacancy}
          </LinkButton>
        ) : null}
        <LinkButton href={applicantsHref} variant="secondary" size="default">
          {t.applicants}
        </LinkButton>
        <LinkButton href={`${jobPath(lang, slug, job.id)}/preview`} variant="secondary" size="default">
          {t.previewAsCandidates}
        </LinkButton>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { Briefcase, Plus } from "lucide-react";
import { ReadOnlyPlanNotice } from "@/components/billing/read-only-plan";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Card } from "@/components/layout/card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { COMPLAINTS_SLUG, LegalLink, TextLink } from "@/components/forms/text-link";
import { isSubscriptionEnded, listJobs } from "@/lib/dal/hiring";
import { organizationCrumb } from "@/lib/app/navigation";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobPagesMessages } from "@/lib/i18n/messages/company/jobs-pages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { appealsPath, billingPath, jobPath, jobsPath } from "@/lib/routes";
import { isEditable, staleOpenText } from "@/lib/jobs/lifecycle";
import { isJobStatus, jobDateText, jobStatusText, jobStatusTone } from "@/lib/jobs/presentation";
import { parseJobCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/jobs">): Promise<Metadata> {
  const { lang } = await params;
  return { title: jobPagesMessages(lang).vacancies, robots: { index: false } };
}

export default async function JobsPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/jobs">) {
  const [{ lang: pageLang, slug }, { after, status: statusParam }] = await Promise.all([params, searchParams]);
  const lang = asLocale(pageLang);
  const t = jobPagesMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization title={t.vacancies} subject="vacancies" />;
  const cursor = parseJobCursor(after);
  const status = isJobStatus(statusParam) ? statusParam : null;
  const [page, ended, appeals] = await Promise.all([
    listJobs(organization.id, cursor, status),
    isSubscriptionEnded(organization.id),
    isReleased("release_partner_directories"),
  ]);
  const canCreate = organization.role !== "member";
  const newJob = canCreate ? (
    <LinkButton href={`${jobsPath(lang, slug)}/new`} size="default" className="gap-2">
      <Plus aria-hidden className="size-4" />
      {t.createVacancy}
    </LinkButton>
  ) : null;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.vacancies}
        description={organization.displayName}
        actions={page.jobs.length > 0 ? newJob : null}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.vacancies }]} />}
      />

      <ReadOnlyPlanNotice lang={lang} ended={ended} billingHref={organization.role === "member" ? null : billingPath(lang, slug)} />

      {page.jobs.length === 0 && status ? (
        <EmptyState icon={Briefcase} title={t.noStatus[status]}>
          <TextLink standalone href={jobsPath(lang, slug)}>
            {t.showAll}
          </TextLink>
        </EmptyState>
      ) : page.jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={t.noneYet}
          description={canCreate ? t.noneYetManager : t.noneYetMember}
        >
          {newJob}
        </EmptyState>
      ) : (
        <ul className="grid gap-3">
          {page.jobs.map((job) => (
            <Card as="li" key={job.id} className="gap-1">
              <TextLink href={jobPath(lang, slug, job.id)} className="break-words">
                {job.title}
              </TextLink>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted-foreground">
                <StatusBadge status={jobStatusTone(job.status, job.moderationState)}>
                  {jobStatusText(job.status, job.moderationState, lang)}
                </StatusBadge>
                <span>
                  {job.city}, {job.country} · {jobDateText(job, lang)}
                </span>
                {job.staleOpen ? <span className="font-medium text-foreground">{staleOpenText(lang)}</span> : null}
                {job.moderationState === "hidden" ? (
                  appeals ? (
                    <TextLink href={appealsPath(lang)}>
                      {t.howToAppeal}
                      <span className="sr-only"> {job.title}</span>
                    </TextLink>
                  ) : (
                    <LegalLink lang={lang} slug={COMPLAINTS_SLUG} newTabLabel={formsMessages(lang).opensInNewTab}>
                      {t.howToAppeal}
                    </LegalLink>
                  )
                ) : null}
                {canCreate && isEditable(job.status) ? (
                  <TextLink href={`${jobPath(lang, slug, job.id)}/edit`}>
                    {t.edit}
                    <span className="sr-only"> {job.title}</span>
                  </TextLink>
                ) : null}
              </p>
            </Card>
          ))}
        </ul>
      )}

      {page.nextCursor ? (
        <TextLink standalone href={jobsPath(lang, slug, { status, after: page.nextCursor })}>
          {t.showMore}
        </TextLink>
      ) : null}
      {cursor ? (
        <TextLink standalone href={jobsPath(lang, slug, { status })}>
          {t.backToNewest}
        </TextLink>
      ) : null}
    </div>
  );
}

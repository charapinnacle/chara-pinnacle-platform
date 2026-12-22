import { FileText } from "lucide-react";
import type { Metadata } from "next";
import { StageFilter } from "@/components/applications/stage-filter";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { TrackerSubmissions } from "@/components/submissions/tracker-submissions";
import { applicationStatusLabel, applicationStatusTones } from "@/lib/applications/presentation";
import { logTrackerView } from "@/lib/applications/tracker-log";
import { listMyApplications } from "@/lib/dal/applications";
import { requireCandidate } from "@/lib/dal/session";
import { isReleased } from "@/lib/dal/release";
import { listMySubmissions } from "@/lib/dal/submissions";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { applicationsMessages } from "@/lib/i18n/messages/worker/applications";
import { rich } from "@/lib/i18n/rich";
import { applicationPath, applicationsPath } from "@/lib/routes";
import { parseApplicationListParams } from "@/lib/validation/application";

export async function generateMetadata({ params }: PageProps<"/[lang]/applications">): Promise<Metadata> {
  return { title: applicationsMessages((await params).lang).list.title, robots: { index: false } };
}

// The journey tracker: the candidate's applications and, while candidate submissions are released, the submissions the
// candidate approved, each named by the partner that proposed it (FR-O5 AC9).
export default async function ApplicationsPage({ params, searchParams }: PageProps<"/[lang]/applications">) {
  const { lang: raw } = await params;
  const lang = asLocale(raw);
  const t = applicationsMessages(lang).list;
  await requireCandidate(lang);

  const { stage, page } = parseApplicationListParams(await searchParams);
  const [{ applications, hasNext }, submissions] = await Promise.all([
    listMyApplications(stage, page),
    isReleased("release_candidate_submissions").then(async (released) =>
      released ? (await listMySubmissions()).filter((submission) => submission.approvedAt !== null) : [],
    ),
  ]);
  const firstUse = applications.length === 0 && !stage && page === 1;
  logTrackerView("list");

  return (
    <div className="grid w-full gap-section">
      <PageHeader title={t.title} description={t.description} />
      {firstUse ? null : <StageFilter basePath={applicationsPath(lang)} stage={stage} />}
      {applications.length === 0 ? (
        firstUse ? (
          <EmptyState icon={FileText} title={t.emptyTitle} description={t.emptyDescription}>
            <LinkButton href={`/${lang}/jobs`}>{t.findVacancies}</LinkButton>
          </EmptyState>
        ) : page > 1 ? (
          <EmptyState icon={FileText} title={t.noMoreOnPage}>
            <TextLink standalone href={applicationsPath(lang, { stage })}>
              {t.backToFirstPage}
            </TextLink>
          </EmptyState>
        ) : (
          <EmptyState icon={FileText} title={t.noneInStage}>
            <form action={applicationsPath(lang)}>
              <FormButton type="submit" variant="secondary" className="w-auto">
                {t.clearFilter}
              </FormButton>
            </form>
          </EmptyState>
        )
      ) : (
        <div className="grid gap-4">
          <ul className="grid gap-3">
            {applications.map((application) => (
              <Card as="li" key={application.id} padding="lg" className="gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-8">
                <div className="grid gap-1">
                  <h2 className="text-h2">
                    <TextLink href={applicationPath(lang, application.id)} className="wrap-anywhere">
                      {application.jobTitle}
                    </TextLink>
                  </h2>
                  <p className="text-muted-foreground wrap-anywhere">{application.employerName}</p>
                </div>
                <div className="grid gap-1.5 sm:justify-items-end">
                  <p>
                    <StatusBadge status={applicationStatusTones[application.status]}>{applicationStatusLabel(application.status, lang)}</StatusBadge>
                  </p>
                  <p className="text-small text-muted-foreground">
                    {rich(t.appliedOn(formatShortDate(application.appliedAt, lang)), {
                      time: (chunk) => <time dateTime={application.appliedAt}>{chunk}</time>,
                    })}
                    {" · "}
                    {rich(t.lastUpdate(formatShortDate(application.lastEventAt, lang)), {
                      time: (chunk) => <time dateTime={application.lastEventAt}>{chunk}</time>,
                    })}
                  </p>
                </div>
              </Card>
            ))}
          </ul>
          {page > 1 || hasNext ? (
            <nav aria-label={t.pagination} className="flex flex-wrap items-center gap-x-6">
              {page > 1 ? (
                <TextLink standalone rel="prev" href={applicationsPath(lang, { stage, page: page - 1 })}>
                  {t.previousPage}
                </TextLink>
              ) : null}
              <span className="text-body text-muted-foreground">{t.page(page)}</span>
              {hasNext ? (
                <TextLink standalone rel="next" href={applicationsPath(lang, { stage, page: page + 1 })}>
                  {t.nextPage}
                </TextLink>
              ) : null}
            </nav>
          ) : null}
        </div>
      )}
      {submissions.length > 0 ? <TrackerSubmissions lang={lang} submissions={submissions} /> : null}
    </div>
  );
}

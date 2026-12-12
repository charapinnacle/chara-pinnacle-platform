import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/forms/text-link";
import { VacancyActions } from "@/components/jobs/vacancy-actions";
import { VacancyView } from "@/components/jobs/vacancy-view";
import { PageContainer } from "@/components/layout/page-container";
import { ShareLinks } from "@/components/public/share-links";
import { getApplicationStates, type ApplicationState } from "@/lib/dal/applications";
import { getPublicJob } from "@/lib/dal/hiring";
import { getApplyHiringRule } from "@/lib/dal/hiring-rules";
import { getSavedJobIds } from "@/lib/dal/saved-jobs";
import { getCurrentUser } from "@/lib/dal/session";
import { countryInSentence } from "@/lib/i18n/format";
import { jobPostingJsonLd } from "@/lib/jobs/job-posting";
import { jobSearchPagePath, jobSearchPageSlug } from "@/lib/jobs/search-pages";
import { logVacancy } from "@/lib/jobs/vacancy-log";
import { companyPagePath, reportPath } from "@/lib/routes";
import { absoluteUrl, vacancyMetadata } from "@/lib/seo/metadata";
import { viewerOf } from "@/lib/jobs/viewer";
import { jobIdSchema } from "@/lib/validation/job";

async function loadJob(id: string) {
  const parsedId = jobIdSchema.safeParse(id);
  return parsedId.success ? getPublicJob(parsedId.data) : null;
}

// A vacancy that is not available has no title to show: the neutral not-found page of this route sets its own.
export async function generateMetadata({ params }: PageProps<"/[lang]/jobs/[id]">): Promise<Metadata> {
  const { id, lang } = await params;
  const job = await loadJob(id);
  return job ? vacancyMetadata(lang, job) : {};
}

// Rendered per request from the database (ADR-0004), so an edit is on the page at once. A vacancy that is not open and
// visible, an id that does not exist and an id that is not a uuid all end in the same notFound(), and a failed read
// throws instead: the error page, never "no longer available".
export default async function PublicJobPage({ params }: PageProps<"/[lang]/jobs/[id]">) {
  const { id, lang } = await params;
  const [job, user] = await Promise.all([loadJob(id), getCurrentUser()]);
  const viewer = viewerOf(user);
  if (!job) {
    logVacancy({ event: "vacancy_view", outcome: "unavailable", viewer });
    notFound();
  }
  logVacancy({ event: "vacancy_view", outcome: "ok", jobId: job.id, viewer });
  const [savedIds, applications, hiringRule] =
    viewer === "candidate" && user
      ? await Promise.all([getSavedJobIds([job.id]), getApplicationStates([job.id]), getApplyHiringRule(user.id, job.countryCode)])
      : [new Set<string>(), new Map<string, ApplicationState>(), null];
  // The pages that list this vacancy with the others of its city and of its occupation in the country (D93); this
  // vacancy is open, so both exist.
  const placeSlug = jobSearchPageSlug({ city: job.city, country: job.country });
  const occupationSlug = jobSearchPageSlug({ occupation: job.occupation, country: job.country });
  return (
    <PageContainer layout="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobPostingJsonLd(job) }} />
      <VacancyView
        job={job}
        employer={job.employer}
        employerHref={job.employerCompanySlug ? companyPagePath(lang, job.employerCompanySlug) : null}
        publishedAt={job.publishedAt}
        actions={
          <div className="grid gap-2">
            <VacancyActions
              job={job}
              lang={lang}
              viewer={viewer}
              saved={savedIds.has(job.id)}
              application={applications.get(job.id) ?? null}
              hiringRule={hiringRule}
            />
            <ShareLinks url={absoluteUrl(`/${lang}/jobs/${job.id}`)} />
          </div>
        }
      />
      <nav aria-label="More vacancies" className="mt-10 flex flex-wrap gap-x-6 border-t pt-4 empty:hidden">
        {placeSlug ? (
          <TextLink standalone href={jobSearchPagePath(lang, placeSlug)}>
            Jobs in {job.city}, {job.country}
          </TextLink>
        ) : null}
        {occupationSlug ? (
          <TextLink standalone href={jobSearchPagePath(lang, occupationSlug)}>
            {job.occupation} jobs in {countryInSentence(job.countryCode, job.country)}
          </TextLink>
        ) : null}
      </nav>
      <nav aria-label="Report" className="flex flex-wrap gap-x-6">
        <TextLink standalone rel="nofollow" href={reportPath(lang, "job", job.id)}>
          Report this vacancy
        </TextLink>
        <TextLink standalone rel="nofollow" href={reportPath(lang, "company", job.id)}>
          Report this company
        </TextLink>
      </nav>
    </PageContainer>
  );
}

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
import { getCountries } from "@/lib/dal/reference";
import { getSavedJobIds } from "@/lib/dal/saved-jobs";
import { getCurrentUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { jobPostingJsonLd } from "@/lib/jobs/job-posting";
import { jobSearchPageHeading, jobSearchPagePath, jobSearchPageSlug } from "@/lib/jobs/search-pages";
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
  const { id, lang: page } = await params;
  const lang = asLocale(page);
  const t = jobSearchMessages(lang).vacancy;
  const [job, user, countries] = await Promise.all([loadJob(id), getCurrentUser(), getCountries(lang)]);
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
  const country = { code: job.countryCode, name: countries.find(({ code }) => code === job.countryCode)?.name ?? job.country };
  return (
    <PageContainer layout="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobPostingJsonLd(job) }} />
      <VacancyView
        lang={lang}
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
      <nav aria-label={t.moreVacancies} className="mt-10 flex flex-wrap gap-x-6 border-t pt-4 empty:hidden">
        {placeSlug ? (
          <TextLink standalone href={jobSearchPagePath(lang, placeSlug)}>
            {jobSearchPageHeading({ city: job.city, country }, lang)}
          </TextLink>
        ) : null}
        {occupationSlug ? (
          <TextLink standalone href={jobSearchPagePath(lang, occupationSlug)}>
            {jobSearchPageHeading({ occupation: job.occupation, country }, lang)}
          </TextLink>
        ) : null}
      </nav>
      <nav aria-label={t.report} className="flex flex-wrap gap-x-6">
        <TextLink standalone rel="nofollow" href={reportPath(lang, "job", job.id)}>
          {t.reportVacancy}
        </TextLink>
        <TextLink standalone rel="nofollow" href={reportPath(lang, "company", job.id)}>
          {t.reportCompany}
        </TextLink>
      </nav>
    </PageContainer>
  );
}

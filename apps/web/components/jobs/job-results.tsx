import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { ApplyButton } from "@/components/jobs/apply-button";
import { SaveJob } from "@/components/jobs/save-job";
import { getApplicationStates, type ApplicationState } from "@/lib/dal/applications";
import { searchJobs, type JobSearchResult } from "@/lib/dal/hiring";
import { getCountries } from "@/lib/dal/reference";
import { getSavedJobIds } from "@/lib/dal/saved-jobs";
import { getCurrentUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { rich } from "@/lib/i18n/rich";
import { formatSalary } from "@/lib/jobs/presentation";
import { searchPath, usedFilters, type JobSearchFilters } from "@/lib/jobs/search-params";
import { viewerOf, type Viewer } from "@/lib/jobs/viewer";
import { applicationPath } from "@/lib/routes";

type ResultRowProps = {
  job: JobSearchResult;
  lang: Locale;
  countryName: string;
  viewer: Viewer;
  saved: boolean;
  application: ApplicationState | undefined;
  next: string;
};

// A row says what a person decides on: the title, the employer, the place, the pay and the date. The facts of the vacancy
// page (employment type, accommodation, visa support) are filters of the search and stay there.
function ResultRow({ job, lang, countryName, viewer, saved, application, next }: ResultRowProps) {
  const t = jobSearchMessages(lang).results;
  const salary = formatSalary(job, lang);
  return (
    <li className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-6">
      <div className="grid min-w-0 gap-1">
        <h2 className="text-h2">
          <TextLink href={`/${lang}/jobs/${job.id}`} className="break-words">
            {job.title}
          </TextLink>
        </h2>
        <p className="text-body break-words text-muted-foreground">
          {job.employerName} · {job.city}, {countryName}
        </p>
        <p className="text-body">
          {salary ? <span className="tabular-nums">{salary}</span> : null}
          {salary ? " · " : null}
          <span className="text-muted-foreground">
            {rich(t.posted(formatDate(job.createdAt, lang)), { time: (date) => <time dateTime={job.createdAt}>{date}</time> })}
          </span>
        </p>
      </div>
      {viewer === "company" ? null : (
        <div className="flex flex-wrap gap-3">
          {application ? (
            <TextLink standalone href={applicationPath(lang, application.id)} aria-label={t.viewApplicationOf(job.title)}>
              {t.viewApplication}
            </TextLink>
          ) : (
            <ApplyButton jobId={job.id} title={job.title} lang={lang} viewer={viewer} next={next} variant="secondary" />
          )}
          <SaveJob jobId={job.id} title={job.title} viewer={viewer} saved={saved} next={next} lang={lang} />
        </div>
      )}
    </li>
  );
}

function applicationOf(state: ApplicationState | undefined): ApplicationState | undefined {
  return state && state.status !== "withdrawn" ? state : undefined;
}

// The results of one address: streamed behind a skeleton by the page, and an error here reaches the error boundary of
// the route, which offers a retry.
export async function JobResults({ lang: page, filters }: { lang: string; filters: JobSearchFilters }) {
  const lang = asLocale(page);
  const t = jobSearchMessages(lang).results;
  const [{ results, nextCursor }, countries, user] = await Promise.all([searchJobs(filters), getCountries(lang), getCurrentUser()]);
  const viewer = viewerOf(user);
  const ids = results.map((job) => job.id);
  const [saved, states] =
    viewer === "candidate"
      ? await Promise.all([getSavedJobIds(ids), getApplicationStates(ids)])
      : [new Set<string>(), new Map<string, ApplicationState>()];
  const countryNames = new Map(countries.map(({ code, name }) => [code, name]));
  const filtered = usedFilters(filters).length > 0;
  const here = searchPath(lang, filters);

  if (results.length === 0) {
    return (
      <div role="status">
        <EmptyState title={filtered ? t.noMatch : t.noneYet} description={filtered ? t.tryFewer : t.checkBack}>
          {filtered ? (
            <TextLink standalone href={`/${lang}/jobs`}>
              {t.clearFilters}
            </TextLink>
          ) : null}
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {nextCursor !== null ? t.shownWithMore(results.length) : t.shown(results.length)}
      </p>
      <ul className="animate-stagger divide-y border-y">
        {results.map((job) => (
          <ResultRow
            key={job.id}
            job={job}
            lang={lang}
            countryName={countryNames.get(job.countryCode) ?? job.countryCode}
            viewer={viewer}
            saved={saved.has(job.id)}
            application={applicationOf(states.get(job.id))}
            next={here}
          />
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6">
        {nextCursor ? (
          <TextLink standalone href={searchPath(lang, { ...filters, cursor: nextCursor })}>
            {t.showMore}
          </TextLink>
        ) : null}
        {filters.cursor ? (
          <TextLink standalone href={searchPath(lang, { ...filters, cursor: undefined })}>
            {t.firstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}

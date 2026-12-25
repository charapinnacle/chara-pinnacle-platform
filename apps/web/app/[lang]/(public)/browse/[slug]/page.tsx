import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { TextLink } from "@/components/forms/text-link";
import { JobResults } from "@/components/jobs/job-results";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { listJobSearchPages } from "@/lib/dal/hiring";
import { getCountries, getOccupations } from "@/lib/dal/reference";
import { asLocale, type Locale, defaultLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { formFilters, searchPath } from "@/lib/jobs/search-params";
import {
  countriesOfSlug,
  jobSearchPagePath,
  jobSearchPages,
  jobSearchPageSlug,
  LISTED_MIN_JOBS,
  slugWords,
  type JobSearchPage,
} from "@/lib/jobs/search-pages";
import { jobSearchPageMetadata } from "@/lib/seo/metadata";

const RELATED_MAX = 12;

// The page of this address and the pages of its country, or null. An address ends with the English name of its country,
// so the entries of each country whose name ends it are read until one of them has the address; the headings name the
// country in the page's language.
async function readPage(slug: string, lang: Locale): Promise<{ page: JobSearchPage; pages: JobSearchPage[] } | null> {
  const [countries, occupations, named] = await Promise.all([getCountries(defaultLocale), getOccupations(), getCountries(lang)]);
  const countryNames = new Map(named.map(({ code, name }) => [code, name]));
  for (const country of countriesOfSlug(slug, countries)) {
    const pages = jobSearchPages(await listJobSearchPages(1, country.code), countries, occupations, lang, countryNames);
    const page = pages.find((candidate) => candidate.slug === slug);
    if (page) return { page, pages };
  }
  return null;
}

// The wider pages of a page (the city without the occupation, the occupation in the whole country, the country) and then
// the narrower ones that are listed, the one with the most vacancies first.
function relatedPages(page: JobSearchPage, pages: readonly JobSearchPage[]): JobSearchPage[] {
  const wider = [
    page.occupation && page.city ? jobSearchPageSlug({ occupation: page.occupationLabel, country: page.countryName }) : null,
    page.city ? jobSearchPageSlug({ city: page.city, country: page.countryName }) : null,
    jobSearchPageSlug({ country: page.countryName }),
  ].flatMap((slug) => pages.filter((other) => other.slug === slug && other.slug !== page.slug));
  const city = page.city === null ? null : slugWords(page.city);
  const narrower = pages.filter(
    (other) =>
      other.slug !== page.slug &&
      other.jobs >= LISTED_MIN_JOBS &&
      !wider.includes(other) &&
      (city === null || slugWords(other.city ?? "") === city) &&
      (page.occupation === null || other.occupation === page.occupation),
  );
  return [...wider, ...narrower.slice(0, RELATED_MAX)];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/browse/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const read = await readPage(slug, asLocale(lang));
  return read ? jobSearchPageMetadata(lang, read.page) : {};
}

// The open vacancies of one place, or of one occupation in one place (D93): the first page of the search with those
// filters under an address and a heading of its own, which a search engine can list. It exists while a vacancy matches;
// an address that names no such place or occupation is not found.
export default async function JobSearchPage({ params }: PageProps<"/[lang]/browse/[slug]">) {
  const { lang: path, slug } = await params;
  const lang = asLocale(path);
  const t = jobSearchMessages(lang).browse;
  const read = await readPage(slug, lang);
  if (!read) notFound();
  const { page, pages } = read;
  const filters = formFilters({ country: page.country, city: page.city ?? undefined, occupation: page.occupation ?? undefined });
  const related = relatedPages(page, pages);
  const vacancies = t.openVacancies(page.jobs);
  const description = page.searchWords.length > 0 ? `${vacancies} ${t.alsoSearchedAs(page.searchWords.join(", "))}` : vacancies;

  return (
    <PageContainer layout="page" className="grid gap-8">
      <PageHeader
        className="animate-rise"
        breadcrumb={
          <Breadcrumbs items={[{ label: navigationMessages(lang).links.findJobs, href: `/${lang}/jobs` }, { label: page.heading }]} />
        }
        title={page.heading}
        description={description}
      />

      <Suspense fallback={<LoadingSkeleton rows={5} />}>
        <JobResults lang={lang} filters={filters} />
      </Suspense>

      <nav aria-label={t.relatedSearches} className="grid gap-2 border-t pt-4">
        <h2 className="text-h3">{t.relatedSearches}</h2>
        <ul className="flex flex-wrap gap-x-6">
          {related.map((other) => (
            <li key={other.slug}>
              <TextLink standalone href={jobSearchPagePath(lang, other.slug)}>
                {other.heading}
              </TextLink>
            </li>
          ))}
          <li>
            <TextLink standalone href={searchPath(lang, filters)}>
              {t.moreFilters}
            </TextLink>
          </li>
        </ul>
      </nav>
    </PageContainer>
  );
}

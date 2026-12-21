import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ActiveFilters } from "@/components/jobs/active-filters";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Notice } from "@/components/forms/notice";
import { JobResults } from "@/components/jobs/job-results";
import { JobSearchForm } from "@/components/jobs/job-search-form";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { getCountries, getCurrencies, getIndustries, getOccupations } from "@/lib/dal/reference";
import { asLocale, defaultLocale } from "@/lib/i18n/locale";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { filterChips } from "@/lib/jobs/filter-chips";
import { parseSearchParams, resolvePlace, searchPath, searchQuery } from "@/lib/jobs/search-params";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/jobs">): Promise<Metadata> {
  return staticPageMetadata("jobs", (await params).lang);
}

export default async function FindJobsPage({ params, searchParams }: PageProps<"/[lang]/jobs">) {
  const [{ lang: page }, rawParams] = await Promise.all([params, searchParams]);
  const lang = asLocale(page);
  const t = jobSearchMessages(lang);
  const [occupations, industries, countries, currencies, englishCountries] = await Promise.all([
    getOccupations(),
    getIndustries(lang),
    getCountries(lang),
    getCurrencies(lang),
    getCountries(defaultLocale),
  ]);
  // A place typed in the home search may name its country in the page's language or in English.
  const { filters, errors } = parseSearchParams(resolvePlace(rawParams, [...countries, ...englishCountries]), lang);
  const ignored = Object.values(errors);
  // The home search names its place in one field; the address of the filters it stands for replaces it, so that the
  // address can be shared and the form shows the country or the city.
  if (rawParams.where !== undefined && ignored.length === 0) redirect(searchPath(lang, filters));
  const chips = filterChips(lang, filters, {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    occupations: new Map(occupations.map(({ code, label }) => [code, label])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  });

  return (
    <PageContainer layout="page" className="grid gap-8">
      <div className="grid gap-6 rounded-3xl border bg-accent/40 p-4 sm:gap-8 sm:p-10">
        <PageHeader title={t.title} className="animate-rise">
          <span aria-hidden className="order-first mb-2 h-1 w-12 rounded-full bg-brand" />
        </PageHeader>

        {ignored.length > 0 ? (
          <Notice tone="warning" role="alert">
            <p className="font-semibold">{t.ignored}</p>
            <ul className="list-disc ps-5">
              {ignored.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          </Notice>
        ) : null}

        <JobSearchForm
          lang={lang}
          query={searchQuery({ ...filters, cursor: undefined })}
          occupations={occupations}
          industries={industries}
          countries={countries}
          currencies={currencies}
        />
      </div>

      <div className="grid gap-4">
        <ActiveFilters lang={lang} chips={chips} />
        <Suspense key={searchQuery(filters)} fallback={<LoadingSkeleton rows={5} />}>
          <JobResults lang={lang} filters={filters} />
        </Suspense>
      </div>
    </PageContainer>
  );
}

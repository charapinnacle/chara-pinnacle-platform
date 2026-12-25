import type { MetadataRoute } from "next";
import { listJobSearchPages } from "@/lib/dal/hiring";
import { getCountries, getOccupations } from "@/lib/dal/reference";
import { releasedSwitches } from "@/lib/dal/release";
import {
  listPublishedLegalSlugs,
  listSitemapCompanies,
  listSitemapCorridorPaths,
  listSitemapPartners,
  listSitemapVacancies,
} from "@/lib/dal/sitemap";
import { env } from "@/lib/env";
import { defaultLocale, locales } from "@/lib/i18n/locale";
import { jobSearchPages, LISTED_MIN_JOBS } from "@/lib/jobs/search-pages";
import { legalSlugs, networkFeatures, rankingGroup, releasedPagePaths } from "@/lib/public/navigation";
import { sitemapEntries, vacancyCapacity } from "@/lib/seo/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [released, corridors] = await Promise.all([releasedSwitches(), listSitemapCorridorPaths()]);
  const languages = released.includes("release_languages") ? locales : [defaultLocale];
  const capacity = vacancyCapacity(legalSlugs.length + networkFeatures.length + rankingGroup(defaultLocale).links.length + 1 + corridors.length, languages.length);
  const [published, vacancies, searchPages, countries, occupations, partners, companies] = await Promise.all([
    listPublishedLegalSlugs(legalSlugs),
    listSitemapVacancies(capacity),
    listJobSearchPages(LISTED_MIN_JOBS),
    getCountries(defaultLocale),
    getOccupations(),
    listSitemapPartners(capacity),
    listSitemapCompanies(capacity),
  ]);
  return sitemapEntries({
    siteUrl: env.NEXT_PUBLIC_SITE_URL,
    languages,
    legalSlugs: published,
    networkPaths: [...releasedPagePaths(released), ...corridors],
    vacancies,
    // Two spellings of one city can share an address ("Al Ain", "Al-Ain"); it is listed once.
    searchPageSlugs: [...new Set(jobSearchPages(searchPages, countries, occupations, defaultLocale).map(({ slug }) => slug))],
    partners,
    companies,
  });
}

import type { MetadataRoute } from "next";
import { formatIsoDate } from "@/lib/i18n/format";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { SHOW_PRICING } from "@/lib/public/navigation";
import { staticPages } from "./pages";

// The protocol allows 50,000 URLs in one file; the capacity target is far below it (NFR-P1), so there is one file.
const SITEMAP_URL_LIMIT = 50_000;

export type SitemapVacancy = { id: string; updatedAt: string };
export type SitemapPartner = { slug: string; updatedAt: string };
export type SitemapCompany = { slug: string; updatedAt: string };

const shownStaticPages = Object.values(staticPages(defaultLocale)).filter(({ path }) => SHOW_PRICING || path !== "pricing");
const staticCount = shownStaticPages.length;

// The room left for vacancies, partner profiles and company pages together, after the static pages and the given number of
// other pages (the legal pages and the released pages of the network); each page is listed once in each language.
export function vacancyCapacity(otherPages: number, languages = 1): number {
  return Math.floor(SITEMAP_URL_LIMIT / languages) - staticCount - otherPages;
}

// The pages everybody may read, the pages of the network whose release is on (FR-L5 AC3: the partner directories in
// release 2a), the open vacancies, the listed job search pages (D93), the public partner profiles (FR-K4 AC7) and the
// company pages with an open vacancy (FR-K5 AC10), as absolute addresses. Nothing else belongs here, and no address has
// a query string; a vacancy, a profile and a company page carry the date they last changed, the other pages none.
// Vacancies come first; the search pages, the profiles and then the company pages fill what is left of the file.
// With more than one language each page is listed in each, with the addresses of all of them (hreflang) and, as the
// default, the address without a language, which opens in the visitor's.
export function sitemapEntries(input: {
  siteUrl: string;
  languages: readonly Locale[];
  legalSlugs: readonly string[];
  networkPaths?: readonly string[];
  vacancies: readonly SitemapVacancy[];
  searchPageSlugs?: readonly string[];
  partners?: readonly SitemapPartner[];
  companies?: readonly SitemapCompany[];
}): MetadataRoute.Sitemap {
  const { siteUrl, languages, legalSlugs, networkPaths = [], vacancies, searchPageSlugs = [], partners = [], companies = [] } = input;
  const at = (path: string) => `${siteUrl}/${defaultLocale}${path}`;
  const room = Math.max(vacancyCapacity(legalSlugs.length + networkPaths.length, languages.length) - vacancies.length, 0);
  const listedSearchPages = searchPageSlugs.slice(0, room);
  const listedPartners = partners.slice(0, room - listedSearchPages.length);
  const english: MetadataRoute.Sitemap = [
    ...shownStaticPages.map(({ path }) => ({ url: at(path ? `/${path}` : "") })),
    ...networkPaths.map((path) => ({ url: at(`/${path}`) })),
    ...legalSlugs.map((slug) => ({ url: at(`/legal/${slug}`) })),
    ...vacancies.map(({ id, updatedAt }) => ({ url: at(`/jobs/${id}`), lastModified: formatIsoDate(updatedAt) })),
    ...listedSearchPages.map((slug) => ({ url: at(`/browse/${slug}`) })),
    ...listedPartners.map(({ slug, updatedAt }) => ({ url: at(`/partners/${slug}`), lastModified: formatIsoDate(updatedAt) })),
    ...companies
      .slice(0, room - listedSearchPages.length - listedPartners.length)
      .map(({ slug, updatedAt }) => ({ url: at(`/companies/${slug}`), lastModified: formatIsoDate(updatedAt) })),
  ];
  if (languages.length < 2) return english;
  return english.flatMap((entry) => {
    const path = entry.url.slice(`${siteUrl}/${defaultLocale}`.length);
    const alternates = {
      languages: { ...Object.fromEntries(languages.map((lang) => [lang, `${siteUrl}/${lang}${path}`])), "x-default": `${siteUrl}${path || "/"}` },
    };
    return languages.map((lang) => ({ ...entry, url: `${siteUrl}/${lang}${path}`, alternates }));
  });
}

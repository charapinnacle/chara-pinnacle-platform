import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";
import type { PublicJob } from "@/lib/dal/hiring";
import type { CompanyPage } from "@/lib/companies/page";
import { corridorPath, corridorsPath, countryName, networkPath } from "@/lib/corridors/presentation";
import type { Corridor, Network } from "@/lib/dal/corridors";
import { env } from "@/lib/env";
import { countryInSentence, formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { seoMessages } from "@/lib/i18n/messages/public/seo";
import { jobSearchPagePath, LISTED_MIN_JOBS, type JobSearchPage } from "@/lib/jobs/search-pages";
import type { PartnerProfile } from "@/lib/partners/profile";
import { FIND_COMPANIES_PATH, FIND_WORKERS_PATH, FOR_PARTNERS_PATH, JOB_ORDERS_PATH, RANKING_PATH, REQUEST_WORKERS_PATH } from "@/lib/public/navigation";
import { companyPagePath, partnerProfilePath } from "@/lib/routes";
import { staticPages, type StaticPageKey } from "./pages";

const TITLE_MAX = 60;
const PARTNER_TITLE_MAX = 70;
const DESCRIPTION_MAX = 160;
const VACANCY_DESCRIPTION_LENGTH = 155;

export function absoluteUrl(path: string): string {
  return new URL(path, env.NEXT_PUBLIC_SITE_URL).toString();
}

// Cuts at max UTF-16 units without leaving half of a surrogate pair at the end.
function cut(text: string, max: number): string {
  const last = text.charCodeAt(max - 1);
  return text.slice(0, last >= 0xd800 && last <= 0xdbff ? max - 1 : max);
}

function fit(text: string, max: number): string {
  return text.length <= max ? text : `${cut(text, max - 1).trimEnd()}…`;
}

// The product name is added only when it fits whole: a title that is cut keeps what names the page, never "Chara Pin…".
function withBrand(title: string, separator: string): string {
  const full = `${title}${separator}${BRAND_NAME}`;
  return full.length <= TITLE_MAX ? full : fit(title, TITLE_MAX);
}

// The canonical address has no query string: a search, a campaign tag and the page itself are one page to a crawler.
// The image of app/opengraph-image.tsx and the site name are named again because a page's openGraph replaces the
// inherited one whole. The title already holds the product name, so it is absolute: the layout's template is not added.
function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title, description, siteName: BRAND_NAME, images: "/opengraph-image" },
  };
}

// English writes a country after a preposition with its article ("the Philippines"); the other languages name it as a
// label or take it as it is.
function inSentence(lang: string, code: string, name: string): string {
  return asLocale(lang) === "en" ? countryInSentence(code, name) : name;
}

export function staticPageMetadata(key: StaticPageKey, lang: string): Metadata {
  const { path, title, description } = staticPages(lang)[key];
  return pageMetadata(title, description, path ? `/${lang}/${path}` : `/${lang}`);
}

export function legalIndexMetadata(lang: string): Metadata {
  return pageMetadata(`${navigationMessages(lang).links.allLegalDocuments} — ${BRAND_NAME}`, seoMessages(lang).legalIndexDescription, `/${lang}/legal`);
}

// The title of a legal document stays English, as the document does; the description says so in the other languages.
export function legalPageMetadata(
  lang: string,
  slug: string,
  document: { title: string; version: number; publishedAt: string },
): Metadata {
  return pageMetadata(
    withBrand(document.title, " — "),
    fit(seoMessages(lang).legalPageDescription(document.title, document.version, formatDate(document.publishedAt, asLocale(lang))), DESCRIPTION_MAX),
    `/${lang}/legal/${slug}`,
  );
}

// The description is the beginning of the text of the vacancy with its line breaks and runs of spaces made single
// spaces, and nothing added to it.
export function vacancyMetadata(lang: string, job: Pick<PublicJob, "id" | "title" | "description" | "employer">): Metadata {
  const description = cut(job.description.replace(/\s+/g, " ").trim(), VACANCY_DESCRIPTION_LENGTH).trimEnd();
  return pageMetadata(withBrand(`${job.title} - ${job.employer.displayName}`, " | "), description, `/${lang}/jobs/${job.id}`);
}

// A directory has one canonical address: its filtered and paged addresses are the same page to a crawler.
export function partnerDirectoryMetadata(lang: string): Metadata {
  const { title, description } = seoMessages(lang).recruitmentDirectory;
  return pageMetadata(withBrand(title, " — "), description, `/${lang}/partners/recruitment`);
}

export function staffingDirectoryMetadata(lang: string): Metadata {
  const { title, description } = seoMessages(lang).staffingDirectory;
  return pageMetadata(withBrand(title, " — "), description, `/${lang}/partners/staffing`);
}

// The page for recruitment and staffing companies (FR-L5).
export function forPartnersPageMetadata(lang: string): Metadata {
  const { title, description } = seoMessages(lang).forPartners;
  return pageMetadata(withBrand(title, " — "), description, `/${lang}/${FOR_PARTNERS_PATH}`);
}

// The public page about job orders (FR-L5); the job orders themselves are behind sign-in and never in a tag (NFR-S11).
export function jobOrdersPageMetadata(lang: string): Metadata {
  return pageMetadata(withBrand(navigationMessages(lang).links.jobOrders, " — "), seoMessages(lang).jobOrdersDescription, `/${lang}/${JOB_ORDERS_PATH}`);
}

export function findCompaniesPageMetadata(lang: string): Metadata {
  return pageMetadata(
    withBrand(navigationMessages(lang).links.findCompanies, " — "),
    seoMessages(lang).findCompaniesDescription,
    `/${lang}/${FIND_COMPANIES_PATH}`,
  );
}

export function findWorkersPageMetadata(lang: string): Metadata {
  return pageMetadata(withBrand(navigationMessages(lang).links.findWorkers, " — "), seoMessages(lang).findWorkersDescription, `/${lang}/${FIND_WORKERS_PATH}`);
}

export function requestWorkersPageMetadata(lang: string): Metadata {
  return pageMetadata(
    withBrand(navigationMessages(lang).links.requestWorkers, " — "),
    seoMessages(lang).requestWorkersDescription,
    `/${lang}/${REQUEST_WORKERS_PATH}`,
  );
}

export function rankingPageMetadata(lang: string): Metadata {
  return pageMetadata(withBrand(navigationMessages(lang).documents.ranking, " — "), seoMessages(lang).rankingDescription, `/${lang}/${RANKING_PATH}`);
}

export function corridorsPageMetadata(lang: string): Metadata {
  return pageMetadata(withBrand(navigationMessages(lang).links.workforceCorridors, " — "), seoMessages(lang).corridorsDescription, corridorsPath(lang));
}

// A corridor with fewer partners than the threshold shows no figure: its page stays out of the index and of the sitemap,
// and its links are still followed (as a company page without a vacancy).
export function corridorPageMetadata(
  lang: string,
  corridor: Pick<Corridor, "source_country" | "source_name" | "destination_country" | "destination_name" | "listed">,
): Metadata {
  const t = seoMessages(lang).corridor;
  const source = inSentence(lang, corridor.source_country, corridor.source_name);
  const destination = inSentence(lang, corridor.destination_country, corridor.destination_name);
  const metadata = pageMetadata(
    withBrand(t.title(corridor.source_name, corridor.destination_name), " — "),
    fit(t.description(source, destination), DESCRIPTION_MAX),
    corridorPath(lang, corridor.source_country, corridor.destination_country),
  );
  return corridor.listed ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

// A page with fewer vacancies than the threshold stays out of the index and of the sitemap, and its links are still
// followed (as a corridor below its own threshold).
export function jobSearchPageMetadata(lang: string, page: Pick<JobSearchPage, "slug" | "heading" | "jobs">): Metadata {
  const metadata = pageMetadata(
    withBrand(page.heading, " — "),
    fit(seoMessages(lang).jobSearchDescription(page.heading), DESCRIPTION_MAX),
    jobSearchPagePath(lang, page.slug),
  );
  return page.jobs >= LISTED_MIN_JOBS ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export function networkPageMetadata(lang: string, network: Pick<Network, "destination_country" | "destination_name">): Metadata {
  const t = seoMessages(lang).network;
  const destination = inSentence(lang, network.destination_country, network.destination_name);
  return pageMetadata(
    withBrand(t.title(network.destination_name), " — "),
    fit(t.description(destination), DESCRIPTION_MAX),
    networkPath(lang, network.destination_country),
  );
}

// The countries of a partner in the page's language, whatever language its profile was read in.
function countries(lang: string, items: readonly { code: string; name: string }[]): string {
  return items.map((item) => inSentence(lang, item.code, countryName(item.code, item.name, asLocale(lang)))).join(seoMessages(lang).listSeparator);
}

// The title names the company, its type and its country, then the product (FR-K4 AC7 gives it whole, so the product name
// is kept even past the 60 characters of the other titles; the part before it is cut at 70). The description is the
// beginning of the partner's own text, or, without one, a sentence made of its own fields; no figure of the platform and
// no word of verification.
export function partnerProfileMetadata(
  lang: string,
  profile: Pick<PartnerProfile, "slug" | "displayName" | "type" | "basedIn" | "description" | "sourceCountries" | "servedCountries">,
): Metadata {
  const t = seoMessages(lang).partner;
  const name = profile.displayName;
  const basedIn = countries(lang, [profile.basedIn]);
  const kind = t.kinds[profile.type];
  const sources = countries(lang, profile.sourceCountries);
  const served = countries(lang, profile.servedCountries);
  const title = `${fit(t.title(name, formsMessages(lang).organizationTypes[profile.type], basedIn), PARTNER_TITLE_MAX)} | ${BRAND_NAME}`;
  const own = profile.description?.replace(/\s+/g, " ").trim();
  const summary = sources
    ? served
      ? t.summaryBoth(name, kind, basedIn, sources, served)
      : t.summarySources(name, kind, basedIn, sources)
    : served
      ? t.summaryServed(name, kind, basedIn, served)
      : t.summary(name, kind, basedIn);
  const description = own ? cut(own, VACANCY_DESCRIPTION_LENGTH).trimEnd() : fit(summary, DESCRIPTION_MAX);
  return pageMetadata(title, description, partnerProfilePath(lang, profile.slug));
}

// The title names the company, its industry and its country, then the product, as the partner profile (FR-K5 AC10). The
// description is the beginning of the company's own text, or a sentence made of its own fields. A page without an open
// vacancy holds nothing to find: it stays out of the index and of the sitemap, and its links are still followed.
export function companyPageMetadata(
  lang: string,
  page: Pick<CompanyPage, "slug" | "displayName" | "basedIn" | "industry" | "description" | "openVacancyCount">,
): Metadata {
  const t = seoMessages(lang).company;
  const country = inSentence(lang, page.basedIn.code, page.basedIn.name);
  const name = page.displayName;
  const industry = page.industry?.name;
  const title = `${fit(industry ? t.titleIndustry(name, industry, country) : t.title(name, country), PARTNER_TITLE_MAX)} | ${BRAND_NAME}`;
  const own = page.description?.replace(/\s+/g, " ").trim();
  // English writes the industry in lower case inside the sentence ("construction company"); German keeps its capitals.
  const fallback = industry ? t.descriptionIndustry(name, industry, industry.toLowerCase(), country) : t.description(name, country);
  const description = own ? cut(own, VACANCY_DESCRIPTION_LENGTH).trimEnd() : fit(fallback, DESCRIPTION_MAX);
  const metadata = pageMetadata(title, description, companyPagePath(lang, page.slug));
  return page.openVacancyCount > 0 ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

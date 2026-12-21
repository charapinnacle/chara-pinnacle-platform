import { countryInSentence } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";

// A page with fewer open vacancies still answers, so that a link to it never breaks, but stays out of the index of the
// search engines and of the sitemap (D93): a page that lists one vacancy says nothing the vacancy does not.
export const LISTED_MIN_JOBS = 3;

// One entry of public.list_job_search_pages: the public vacancies of a country, of a city, or of an occupation in either.
export type JobSearchPageEntry = { occupation: string | null; country: string; city: string | null; jobs: number };

export type JobSearchPage = JobSearchPageEntry & {
  slug: string;
  heading: string;
  countryName: string;
  occupationLabel: string | null;
  searchWords: readonly string[];
};

type Country = { code: string; name: string };
type Occupation = { code: string; label: string; synonyms: readonly string[] };

// A name as it stands in an address: its Latin letters and digits in lower case and without accents, joined by hyphens.
// A letter that has no plain form (ø, ß) is left out like a space; the page is found by comparing addresses built the
// same way, so the loss never breaks one.
export function slugWords(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// "nursing-professionals-jobs-in-dubai-united-arab-emirates", "jobs-in-germany". Null when a name leaves no word for the
// address (a city written in another script): such a place has no page.
export function jobSearchPageSlug(names: { occupation?: string | null; city?: string | null; country: string }): string | null {
  const [occupation, city, country] = [names.occupation, names.city, names.country].map((name) => (name ? slugWords(name) : null));
  if (occupation === "" || city === "" || !country) return null;
  return `${occupation ? `${occupation}-` : ""}jobs-in-${city ? `${city}-` : ""}${country}`;
}

export function jobSearchPagePath(lang: string, slug: string): string {
  return `/${lang}/browse/${slug}`;
}

// "Nursing professionals jobs in Dubai, United Arab Emirates", "Jobs in the Philippines"; the country is named in the
// language of the page, and outside English the place stands alone after the words, never inside a sentence.
export function jobSearchPageHeading(
  names: { occupation?: string | null; city?: string | null; country: Country },
  lang: Locale,
): string {
  const { heading } = jobSearchMessages(lang);
  const country = lang === "en" ? countryInSentence(names.country.code, names.country.name) : names.country.name;
  const place = names.city ? `${names.city}, ${names.country.name}` : country;
  return names.occupation ? heading.occupationInPlace(names.occupation, place) : heading.place(place);
}

// The countries whose name ends the address, the longest name first ("Papua New Guinea" before "Guinea"): the page asks
// the database for the entries of each until one has this address.
export function countriesOfSlug(slug: string, countries: readonly Country[]): Country[] {
  return countries
    .map((country) => ({ country, words: slugWords(country.name) }))
    .filter(({ words }) => words !== "" && slug.endsWith(`-${words}`))
    .sort((a, b) => b.words.length - a.words.length)
    .map(({ country }) => country);
}

// The entries as pages, in the order given. An entry whose country or occupation the reference lists do not know, or
// whose names leave no address, is no page. The addresses are made of the English names of countries; the headings name
// a country by countryNames (its name in lang by code) when it holds it.
export function jobSearchPages(
  entries: readonly JobSearchPageEntry[],
  countries: readonly Country[],
  occupations: readonly Occupation[],
  lang: Locale,
  countryNames: ReadonlyMap<string, string> = new Map(),
): JobSearchPage[] {
  const countryOf = new Map(countries.map((country) => [country.code, country]));
  const occupationOf = new Map(occupations.map((occupation) => [occupation.code, occupation]));
  return entries.flatMap((entry) => {
    const country = countryOf.get(entry.country);
    const occupation = entry.occupation === null ? null : occupationOf.get(entry.occupation);
    if (!country || occupation === undefined) return [];
    const names = { occupation: occupation?.label, city: entry.city, country: country.name };
    const slug = jobSearchPageSlug(names);
    if (slug === null) return [];
    return [
      {
        ...entry,
        slug,
        heading: jobSearchPageHeading({ ...names, country: { code: country.code, name: countryNames.get(country.code) ?? country.name } }, lang),
        countryName: country.name,
        occupationLabel: occupation?.label ?? null,
        searchWords: occupation?.synonyms ?? [],
      },
    ];
  });
}

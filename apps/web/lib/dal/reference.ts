import "server-only";
import type { Database } from "@chara-pinnacle/db-types";
import { createClient, type PostgrestError } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import type { AgencyWorkRule } from "@/lib/compliance/agency-work";
import { env } from "@/lib/env";
import { defaultLocale, intlLocale, type Locale } from "@/lib/i18n/locale";
import { industryMessages } from "@/lib/i18n/messages/common/industries";
import { OTHER_INDUSTRY } from "@/lib/validation/organization";

export type ReferenceItem = { code: string; name: string; synonyms?: string[] };
export type OccupationItem = { code: string; label: string; synonyms: string[] };

const PAGE_SIZE = 100;
const REVALIDATE_SECONDS = 6 * 60 * 60;

// The lists are public and change only with a migration, so they are read once for all visitors and kept for hours,
// not once per page view. The client holds no session: a cached value must never depend on who asked.
const anonymousClient = () =>
  createClient<Database>(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

type Page<Row> = { data: Row[]; count: number | null; error: null } | { data: null; count: null; error: PostgrestError };

// The Data API returns at most 100 rows. The first page also reports the total, so the other pages are read together.
export async function readAll<Row>(what: string, readPage: (from: number) => PromiseLike<Page<Row>>): Promise<Row[]> {
  const first = await readPage(0);
  if (first.error) throw new Error(`The ${what} could not be loaded`, { cause: first.error });
  const pages = Math.ceil((first.count ?? 0) / PAGE_SIZE);
  const starts = Array.from({ length: Math.max(pages - 1, 0) }, (_, index) => (index + 1) * PAGE_SIZE);
  const rest = await Promise.all(starts.map(readPage));
  return [first, ...rest].flatMap((page) => {
    if (page.error) throw new Error(`The ${what} could not be loaded`, { cause: page.error });
    return page.data;
  });
}

async function readNamed(table: "countries" | "currencies" | "languages"): Promise<ReferenceItem[]> {
  const supabase = anonymousClient();
  const items = await readAll(table, (from) =>
    supabase.from(table).select("code, name", { count: "exact" }).order("code").range(from, from + PAGE_SIZE - 1),
  );
  return items.sort((a, b) => a.name.localeCompare(b.name, "en"));
}

const cached = <Value>(key: string, read: () => Promise<Value>) =>
  unstable_cache(read, ["reference", key], { revalidate: REVALIDATE_SECONDS, tags: [`reference:${key}`] });

// The industries and the occupations also change in the admin console, which expires the list at once.
export const INDUSTRIES_TAG = "reference:industries";
export const OCCUPATIONS_TAG = "reference:occupations";

const countries = cached("countries", () => readNamed("countries"));
const currencies = cached("currencies", () => readNamed("currencies"));
const languages = cached("languages", () => readNamed("languages"));

// The lists keep their English names from the database; another language names each code with Intl.DisplayNames and
// sorts by that language's alphabet. A code Intl does not know keeps its English name.
function renamed(items: ReferenceItem[], type: "region" | "currency" | "language", lang: Locale): ReferenceItem[] {
  if (lang === defaultLocale) return items;
  const names = new Intl.DisplayNames(intlLocale(lang), { type, fallback: "none" });
  return items
    .map((item) => ({ ...item, name: names.of(item.code) ?? item.name }))
    .sort((a, b) => a.name.localeCompare(b.name, intlLocale(lang)));
}

export async function getCountries(lang: Locale): Promise<ReferenceItem[]> {
  return renamed(await countries(), "region", lang);
}

export async function getCurrencies(lang: Locale): Promise<ReferenceItem[]> {
  return renamed(await currencies(), "currency", lang);
}

export async function getLanguages(lang: Locale): Promise<ReferenceItem[]> {
  return renamed(await languages(), "language", lang);
}
// With their search words; Other closes the list.
const industries = cached("industries", async (): Promise<ReferenceItem[]> => {
  const supabase = anonymousClient();
  const items = await readAll("industries", (from) =>
    supabase.from("industries").select("code, name, synonyms", { count: "exact" }).order("code").range(from, from + PAGE_SIZE - 1),
  );
  const other = (item: ReferenceItem) => Number(item.code === OTHER_INDUSTRY);
  return items.sort((a, b) => other(a) - other(b) || a.name.localeCompare(b.name, "en"));
});

export async function getIndustries(lang: Locale): Promise<ReferenceItem[]> {
  const items = await industries();
  if (lang === defaultLocale) return items;
  const names: Partial<Record<string, string>> = industryMessages(lang);
  const other = (item: ReferenceItem) => Number(item.code === OTHER_INDUSTRY);
  return items
    .map((item) => ({ ...item, name: names[item.code] ?? item.name }))
    .sort((a, b) => other(a) - other(b) || a.name.localeCompare(b.name, intlLocale(lang)));
}

export const getOccupations = cached("occupations", async (): Promise<OccupationItem[]> => {
  const supabase = anonymousClient();
  return readAll("occupations", (from) =>
    supabase.from("occupations").select("code, label, synonyms", { count: "exact" }).order("label").order("code").range(from, from + PAGE_SIZE - 1),
  );
});

// The agency-work rules of the destination countries (FR-P2, FR-M1, FR-L2): public law, changed by a migration, read for
// everyone like the lists above.
export const getAgencyWorkRules = cached("agency_work_rules", async (): Promise<AgencyWorkRule[]> => {
  const { data, error } = await anonymousClient()
    .from("agency_work_rules")
    .select("id, destination_country, non_eu_workers_only, title, notice, source_url, reviewed_on")
    .order("destination_country")
    .order("id");
  if (error) throw new Error("The agency work rules could not be loaded", { cause: error });
  return data.map((row) => ({
    id: row.id,
    destination: row.destination_country,
    nonEuWorkersOnly: row.non_eu_workers_only,
    title: row.title,
    notice: row.notice,
    sourceUrl: row.source_url,
    reviewedOn: row.reviewed_on,
  }));
});

// The City suggestions of the home search, asked for as the visitor types. Not cached here: the route that calls this
// sets the HTTP cache, and the answer changes when a vacancy opens in a new city.
export async function suggestCities(country: string, query: string): Promise<string[]> {
  const { data, error } = await anonymousClient().rpc("suggest_cities", { p_country: country, p_query: query });
  if (error) throw new Error("The city suggestions could not be loaded", { cause: error });
  return data;
}

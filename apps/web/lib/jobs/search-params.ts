import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { jobSearchErrorMessages } from "@/lib/i18n/messages/public/jobs-search-errors";
import { characters } from "@/lib/utils";
import { employmentTypes, MAX_REQUIRED_EXPERIENCE, salaryPeriods } from "@/lib/validation/job";

// The limits below repeat those of public.search_jobs, which stays the authority and clamps or refuses again:
// 20 and 50 are its v_limit, 100 its p_q and p_city length, 2 to 100 its p_employer length, 0 to 40 its p_experience,
// 9,999,999.99 its p_salary_min ceiling.
const SEARCH_DEFAULT_LIMIT = 20;
const SEARCH_MAX_LIMIT = 50;

const MAX_TEXT = 100;
const MIN_EMPLOYER = 2;
const MAX_SALARY = 9_999_999.99;

// The exact shape of the next_cursor search_jobs returns: the relevance, the creation time in UTC with microseconds, the id.
// The function casts the parts and refuses a cursor that does not cast, which would be an error page for a typed address.
const CURSOR =
  /^\d+(?:\.\d+)?(?:e[+-]\d+)?\|(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})\.\d{6}Z\|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function isCursor(value: string): boolean {
  const seconds = CURSOR.exec(value)?.[1];
  if (seconds === undefined) return false;
  const parsed = new Date(`${seconds}Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(seconds);
}

// A text field of the form or the address: surrounding spaces go, and an empty value means "not set".
function optional<Output extends string>(schema: z.ZodType<Output, string>) {
  return z.string().trim().pipe(z.union([z.literal(""), schema]));
}

// The filters of the search, each refusing a value with a message in the language of the page.
function filterFieldsIn(lang: Locale) {
  const t = jobSearchErrorMessages(lang);
  const experienceFormat = t.experienceFormat(MAX_REQUIRED_EXPERIENCE);
  return {
    q: optional(z.string().refine((value) => characters(value) <= MAX_TEXT, { error: t.keywordTooLong })),
    country: optional(z.string().toUpperCase().regex(/^[A-Z]{2}$/, { error: t.selectCountry })),
    city: optional(z.string().refine((value) => characters(value) <= MAX_TEXT, { error: t.cityTooLong })),
    employer: optional(
      z.string().refine((value) => characters(value) >= MIN_EMPLOYER && characters(value) <= MAX_TEXT, { error: t.employerLength }),
    ),
    experience: optional(
      z
        .string()
        .regex(/^\d{1,2}$/, { error: experienceFormat })
        .refine((value) => Number(value) <= MAX_REQUIRED_EXPERIENCE, { error: experienceFormat }),
    ),
    occupation: optional(z.string().regex(/^\d{4}$/, { error: t.selectOccupation })),
    industry: optional(z.string().toUpperCase().regex(/^[A-Z]$/, { error: t.selectIndustry })),
    employment_type: optional(z.enum(employmentTypes, { error: t.selectEmploymentType })),
    salary_min: optional(
      z
        .string()
        .regex(/^\d+(\.\d{1,2})?$/, { error: t.salaryFormat })
        .refine((value) => Number(value) > 0 && Number(value) <= MAX_SALARY, { error: t.salaryFormat }),
    ),
    salary_currency: optional(z.string().toUpperCase().regex(/^[A-Z]{3}$/, { error: t.selectCurrency })),
    salary_period: optional(z.enum(salaryPeriods, { error: t.selectPayPeriod })),
    recruitment: optional(z.enum(["local", "international"], { error: t.selectRecruitment })),
  };
}

type FilterName = keyof ReturnType<typeof filterFieldsIn>;
const filterNames = Object.keys(filterFieldsIn(defaultLocale)) as FilterName[];

type SalaryTerms = { salary_min?: string; salary_currency?: string; salary_period?: string };

// A minimum salary only means something with its currency and pay period; the missing one is named.
function salaryIssues({ salary_min, salary_currency, salary_period }: SalaryTerms, lang: Locale): [FilterName, string][] {
  if (!salary_min) return [];
  const t = jobSearchErrorMessages(lang);
  const issues: [FilterName, string][] = [];
  if (!salary_currency) issues.push(["salary_currency", t.currencyForSalary]);
  if (!salary_period) issues.push(["salary_period", t.periodForSalary]);
  return issues;
}

// The form checks the same fields as the address, so a value the form accepts is one the address can carry. Its values
// stay text (an empty one is "not set") so that what it validates is what it edits.
export const searchFormSchema = byLang((lang) =>
  z.object({ ...filterFieldsIn(lang), accommodation: z.boolean(), visa_support: z.boolean() }).check((context) => {
    for (const [path, message] of salaryIssues(context.value, lang)) {
      context.issues.push({ code: "custom", input: context.value, path: [path], message });
    }
  }),
);

export type SearchFormInput = z.input<ReturnType<typeof searchFormSchema>>;
type SearchFormValues = z.output<ReturnType<typeof searchFormSchema>>;

export type JobSearchFilters = {
  q?: string;
  country?: string;
  city?: string;
  employer?: string;
  experience?: number;
  occupation?: string;
  industry?: string;
  employment_type?: Exclude<SearchFormValues["employment_type"], "">;
  salary_min?: number;
  salary_currency?: string;
  salary_period?: Exclude<SearchFormValues["salary_period"], "">;
  accommodation?: true;
  visa_support?: true;
  recruitment?: Exclude<SearchFormValues["recruitment"], "">;
  cursor?: string;
  limit: number;
};

type SearchParamName = FilterName | "cursor";
type SearchErrors = Partial<Record<SearchParamName, string>>;

// The filters of a validated form: what is empty is not a filter, and the currency and the pay period are only
// carried with a minimum salary.
export function formFilters(values: Partial<SearchFormValues>): JobSearchFilters {
  const salary = values.salary_min ? Number(values.salary_min) : undefined;
  return {
    q: values.q || undefined,
    country: values.country || undefined,
    city: values.city || undefined,
    employer: values.employer || undefined,
    experience: values.experience ? Number(values.experience) : undefined,
    occupation: values.occupation || undefined,
    industry: values.industry || undefined,
    employment_type: values.employment_type || undefined,
    salary_min: salary,
    salary_currency: salary === undefined ? undefined : values.salary_currency || undefined,
    salary_period: salary === undefined ? undefined : values.salary_period || undefined,
    accommodation: values.accommodation || undefined,
    visa_support: values.visa_support || undefined,
    recruitment: values.recruitment || undefined,
    limit: SEARCH_DEFAULT_LIMIT,
  };
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

function parseLimit(value: string | undefined): number {
  if (value === undefined || !/^-?\d+$/.test(value.trim())) return SEARCH_DEFAULT_LIMIT;
  return Math.min(Math.max(Number(value), 1), SEARCH_MAX_LIMIT);
}

const urlFields = byLang((lang) => z.object(filterFieldsIn(lang)).partial());

// An address is shared and typed by hand, so nothing in it is trusted: a value that does not parse is dropped and
// reported under the name of its parameter, in the language of the page, the others are kept, and parameters that are not
// filters are ignored.
export function parseSearchParams(raw: RawParams, lang: Locale): { filters: JobSearchFilters; errors: SearchErrors } {
  const errors: SearchErrors = {};
  const given: Record<string, string> = {};
  for (const name of filterNames) {
    const value = first(raw[name]);
    if (value !== undefined) given[name] = value;
  }

  const attempt = urlFields(lang).safeParse(given);
  if (!attempt.success) {
    for (const issue of attempt.error.issues) {
      const name = String(issue.path[0]) as FilterName;
      errors[name] ??= issue.message;
      delete given[name];
    }
  }
  const values = urlFields(lang).parse(given);

  const issues = salaryIssues(values, lang);
  for (const [name, message] of issues) errors[name] ??= message;
  const filters: JobSearchFilters = {
    ...formFilters({
      ...values,
      salary_min: issues.length === 0 ? values.salary_min : "",
      accommodation: first(raw.accommodation) === "true",
      visa_support: first(raw.visa_support) === "true",
    }),
    limit: parseLimit(first(raw.limit)),
  };

  const cursor = first(raw.cursor);
  if (cursor !== undefined) {
    if (isCursor(cursor)) filters.cursor = cursor;
    else errors.cursor = jobSearchErrorMessages(lang).invalidCursor;
  }
  return { filters, errors };
}

const sameText = (a: string, b: string) => a.localeCompare(b, "en", { sensitivity: "base" }) === 0;

type Country = { code: string; name: string };

// A code counts only as typed in capitals ("DE"): in lower case, two letters are as often a city's short form ("la") or a
// word ("no", "in") as a country.
const countryOf = (place: string, countries: readonly Country[]) =>
  countries.find(({ code, name }) => sameText(name, place) || code === place);

// The one place field of the home search (where): a country name (in any case, with or without accents) or code becomes
// the country filter, "City, Country" both filters, anything else the city. It replaces a country or city of the same
// address. Other names of a country ("UK", "Holland") are not known to the reference data and stay a city (D87).
export function resolvePlace(raw: RawParams, countries: readonly Country[]): RawParams {
  const { where, ...rest } = raw;
  const place = first(where)?.trim();
  if (!place) return rest;
  const country = countryOf(place, countries);
  if (country) return { ...rest, country: country.code, city: undefined };
  const comma = place.lastIndexOf(",");
  const city = place.slice(0, comma).trim();
  const inCountry = comma > 0 && city ? countryOf(place.slice(comma + 1).trim(), countries) : undefined;
  return inCountry ? { ...rest, city, country: inCountry.code } : { ...rest, city: place, country: undefined };
}

const QUERY_ORDER = [
  "q", "country", "city", "employer", "experience", "occupation", "industry", "employment_type", "salary_min", "salary_currency", "salary_period",
  "accommodation", "visa_support", "recruitment", "cursor",
] as const satisfies readonly (keyof JobSearchFilters)[];

// The inverse of parseSearchParams for a valid filter set; a limit equal to the default is not written.
export function searchQuery(filters: JobSearchFilters): string {
  const params = new URLSearchParams();
  for (const name of QUERY_ORDER) {
    const value = filters[name];
    if (value !== undefined) params.set(name, String(value));
  }
  if (filters.limit !== SEARCH_DEFAULT_LIMIT) params.set("limit", String(filters.limit));
  return params.toString();
}

// The names of the filters that are set; the page cursor and the page size are not filters.
export function usedFilters(filters: JobSearchFilters): string[] {
  return QUERY_ORDER.filter((name) => name !== "cursor" && filters[name] !== undefined);
}

export function searchPath(lang: string, filters: JobSearchFilters): string {
  const query = searchQuery(filters);
  return query === "" ? `/${lang}/jobs` : `/${lang}/jobs?${query}`;
}

// The values the form shows for the filters in an address (without the page cursor).
export function formDefaults(query: string): SearchFormInput {
  const { filters } = parseSearchParams(Object.fromEntries(new URLSearchParams(query)), defaultLocale);
  return {
    q: filters.q ?? "",
    country: filters.country ?? "",
    city: filters.city ?? "",
    employer: filters.employer ?? "",
    experience: filters.experience === undefined ? "" : String(filters.experience),
    occupation: filters.occupation ?? "",
    industry: filters.industry ?? "",
    employment_type: filters.employment_type ?? "",
    salary_min: filters.salary_min === undefined ? "" : String(filters.salary_min),
    salary_currency: filters.salary_currency ?? "",
    salary_period: filters.salary_period ?? "",
    accommodation: filters.accommodation ?? false,
    visa_support: filters.visa_support ?? false,
    recruitment: filters.recruitment ?? "",
  };
}

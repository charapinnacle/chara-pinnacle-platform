import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { partnersSearchMessages } from "@/lib/i18n/messages/public/partners-search";
import { sizeBands, staffingTypes } from "@/lib/validation/workforce-offer";

// The limits below repeat those of public.search_partners, which stays the authority and refuses again: 20 and 50 its
// page size, 20 source countries, 1 to 100,000 workers and 1 to 365 days.
const SEARCH_DEFAULT_LIMIT = 20;
const SEARCH_MAX_LIMIT = 50;
const MAX_SOURCES = 20;
const MAX_CAPACITY = 100_000;
const MAX_WITHIN_DAYS = 365;

// The exact shape of the next_cursor search_partners returns: the matched filter count, the profile time in UTC with
// microseconds, the id.
const CURSOR = /^\d{1,2}\|(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})\.\d{6}Z\|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function isCursor(value: string): boolean {
  const seconds = CURSOR.exec(value)?.[1];
  if (seconds === undefined) return false;
  const parsed = new Date(`${seconds}Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(seconds);
}

type RecruitmentPreference = Database["public"]["Enums"]["recruitment_preference"];
export const recruitmentFilterValues = ["local", "international"] as const satisfies readonly RecruitmentPreference[];

// The two directories share one search (search_partners p_kind): recruitment companies (FR-L1) and staffing partners
// (FR-L2).
export type PartnerDirectoryKind = "recruitment" | "staffing";

// The filters named on a result card and in the search log, in their order (search_partners matched_filters).
export const matchedFilterNames = [
  "destination", "occupation", "based_in", "sources_from", "industry", "language", "recruitment_type", "staffing_type",
  "workforce_size", "capacity", "timeframe",
] as const;
export type MatchedFilter = (typeof matchedFilterNames)[number];

function optional<Output extends string>(schema: z.ZodType<Output, string>) {
  return z.string().trim().pipe(z.union([z.literal(""), schema]));
}

const COUNTRY = /^[A-Z]{2}$/;
const country = (error: string) => z.string().toUpperCase().regex(COUNTRY, { error });

function wholeNumber(max: number, error: string) {
  return z
    .string()
    .regex(/^\d+$/, { error })
    .refine((value) => Number(value) >= 1 && Number(value) <= max, { error });
}

// The schemas of one language: the address and the form check the same fields, so what the form accepts the address can
// carry.
const schemas = byLang((lang) => {
  const t = partnersSearchMessages(lang).errors;
  const filterFields = {
    destination: optional(country(t.destination)),
    occupation: optional(z.string().regex(/^\d{4}$/, { error: t.occupation })),
    based_in: optional(country(t.basedIn)),
    industry: optional(z.string().toUpperCase().regex(/^[A-Z]$/, { error: t.industry })),
    language: optional(z.string().toLowerCase().regex(/^[a-z]{2}$/, { error: t.language })),
    recruitment: optional(z.enum(recruitmentFilterValues, { error: t.recruitment })),
    workforce_size: optional(z.enum(sizeBands, { error: t.workforceSize })),
    capacity: optional(wholeNumber(MAX_CAPACITY, t.capacity)),
    within_days: optional(wholeNumber(MAX_WITHIN_DAYS, t.withinDays)),
  };
  const sources = z
    .array(country(t.sources))
    .transform((codes) => [...new Set(codes)])
    .refine((codes) => codes.length <= MAX_SOURCES, { error: t.sources });
  const staffingTypeList = z
    .array(z.string().trim().toLowerCase().pipe(z.enum(staffingTypes, { error: t.staffingType })))
    .transform((types) => [...new Set(types)]);
  return {
    errors: t,
    url: z.object(filterFields).partial(),
    sources,
    staffingTypes: staffingTypeList,
    form: z.object({ ...filterFields, sources_from: sources, staffing_type: staffingTypeList }),
  };
});

export const partnerSearchFormSchema = (lang: string) => schemas(lang).form;

export type PartnerSearchFormInput = z.input<ReturnType<typeof partnerSearchFormSchema>>;
type PartnerSearchFormValues = z.output<ReturnType<typeof partnerSearchFormSchema>>;

export type PartnerSearchFilters = {
  destination?: string;
  occupation?: string;
  based_in?: string;
  sources_from?: string[];
  industry?: string;
  language?: string;
  recruitment?: (typeof recruitmentFilterValues)[number];
  staffing_type?: (typeof staffingTypes)[number][];
  workforce_size?: (typeof sizeBands)[number];
  capacity?: number;
  within_days?: number;
  cursor?: string;
  limit: number;
};

type FieldName = Exclude<keyof PartnerSearchFormValues, "sources_from" | "staffing_type">;
type FilterName = FieldName | "sources_from" | "staffing_type";
type SearchErrors = Partial<Record<FilterName | "cursor", string>>;

export function formFilters(values: Partial<PartnerSearchFormValues>): PartnerSearchFilters {
  return {
    destination: values.destination || undefined,
    occupation: values.occupation || undefined,
    based_in: values.based_in || undefined,
    sources_from: values.sources_from?.length ? values.sources_from : undefined,
    industry: values.industry || undefined,
    language: values.language || undefined,
    recruitment: values.recruitment || undefined,
    staffing_type: values.staffing_type?.length ? values.staffing_type : undefined,
    workforce_size: values.workforce_size || undefined,
    capacity: values.capacity ? Number(values.capacity) : undefined,
    within_days: values.within_days ? Number(values.within_days) : undefined,
    limit: SEARCH_DEFAULT_LIMIT,
  };
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

function parseLimit(value: string | undefined): number {
  if (value === undefined || !/^-?\d+$/.test(value.trim())) return SEARCH_DEFAULT_LIMIT;
  return Math.min(Math.max(Number(value), 1), SEARCH_MAX_LIMIT);
}

const fieldNames = Object.keys(schemas(defaultLocale).url.shape) as FieldName[];

// The filters each directory offers; a parameter of the other directory is ignored like any parameter that is not a
// filter. Language, recruitment type and source countries are recruitment filters (spec section 15 names none of them
// for staffing), staffing types and the workforce size staffing filters.
const otherDirectoryFilters: Record<PartnerDirectoryKind, readonly FilterName[]> = {
  recruitment: ["staffing_type", "workforce_size"],
  staffing: ["language", "recruitment", "sources_from"],
};

// An address is shared and typed by hand: a value that does not parse is dropped and reported under the name of its
// parameter, the others are kept, and parameters that are not filters are ignored. sources_from and staffing_type are
// comma lists.
export function parsePartnerSearchParams(
  raw: RawParams,
  kind: PartnerDirectoryKind,
  lang: Locale,
): { filters: PartnerSearchFilters; errors: SearchErrors } {
  const { errors: t, url: urlFields, sources: sourcesSchema, staffingTypes: staffingTypesSchema } = schemas(lang);
  const ignored = otherDirectoryFilters[kind];
  const errors: SearchErrors = {};
  const given: Record<string, string> = {};
  for (const name of fieldNames) {
    const value = first(raw[name]);
    if (value !== undefined && !ignored.includes(name)) given[name] = value;
  }
  const attempt = urlFields.safeParse(given);
  if (!attempt.success) {
    for (const issue of attempt.error.issues) {
      const name = String(issue.path[0]) as FieldName;
      errors[name] ??= issue.message;
      delete given[name];
    }
  }
  const values = urlFields.parse(given);

  let sources: string[] = [];
  const rawSources = ignored.includes("sources_from") ? undefined : first(raw.sources_from)?.trim();
  if (rawSources) {
    const parsed = sourcesSchema.safeParse(rawSources.split(",").map((code) => code.trim()));
    if (parsed.success) sources = parsed.data;
    else errors.sources_from = t.sources;
  }

  let types: PartnerSearchFilters["staffing_type"] = [];
  const rawTypes = ignored.includes("staffing_type") ? undefined : first(raw.staffing_type)?.trim();
  if (rawTypes) {
    const parsed = staffingTypesSchema.safeParse(rawTypes.split(","));
    if (parsed.success) types = parsed.data;
    else errors.staffing_type = t.staffingType;
  }

  const filters: PartnerSearchFilters = {
    ...formFilters({ ...values, sources_from: sources, staffing_type: types }),
    limit: parseLimit(first(raw.limit)),
  };
  const cursor = first(raw.cursor);
  if (cursor !== undefined) {
    if (isCursor(cursor)) filters.cursor = cursor;
    else errors.cursor = t.cursor;
  }
  return { filters, errors };
}

const QUERY_ORDER = [
  "destination", "occupation", "based_in", "sources_from", "industry", "language", "recruitment", "staffing_type", "workforce_size",
  "capacity", "within_days", "cursor",
] as const satisfies readonly (keyof PartnerSearchFilters)[];

// The inverse of parsePartnerSearchParams for a valid filter set; a limit equal to the default is not written.
export function partnerSearchQuery(filters: PartnerSearchFilters): string {
  const params = new URLSearchParams();
  for (const name of QUERY_ORDER) {
    const value = filters[name];
    if (value !== undefined) params.set(name, Array.isArray(value) ? value.join(",") : String(value));
  }
  if (filters.limit !== SEARCH_DEFAULT_LIMIT) params.set("limit", String(filters.limit));
  return params.toString();
}

export function hasPartnerFilters(filters: PartnerSearchFilters): boolean {
  return QUERY_ORDER.some((name) => name !== "cursor" && filters[name] !== undefined);
}

// Capacity, timeframe and several source countries at once need the plan feature advanced_partner_search.
export function usesAdvancedFilters(filters: PartnerSearchFilters): boolean {
  return filters.capacity !== undefined || filters.within_days !== undefined || (filters.sources_from?.length ?? 0) > 1;
}

export function partnerDirectoryPath(lang: string, kind: PartnerDirectoryKind, filters?: PartnerSearchFilters): string {
  const query = filters ? partnerSearchQuery(filters) : "";
  return query === "" ? `/${lang}/partners/${kind}` : `/${lang}/partners/${kind}?${query}`;
}

// The values the form shows for the filters in an address (without the page cursor); the refusals are not shown, so their
// language does not matter.
export function partnerFormDefaults(query: string, kind: PartnerDirectoryKind): PartnerSearchFormInput {
  const { filters } = parsePartnerSearchParams(Object.fromEntries(new URLSearchParams(query)), kind, defaultLocale);
  return {
    destination: filters.destination ?? "",
    occupation: filters.occupation ?? "",
    based_in: filters.based_in ?? "",
    sources_from: filters.sources_from ?? [],
    industry: filters.industry ?? "",
    language: filters.language ?? "",
    recruitment: filters.recruitment ?? "",
    staffing_type: filters.staffing_type ?? [],
    workforce_size: filters.workforce_size ?? "",
    capacity: filters.capacity === undefined ? "" : String(filters.capacity),
    within_days: filters.within_days === undefined ? "" : String(filters.within_days),
  };
}

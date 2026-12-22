import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { findEmployersSearchMessages } from "@/lib/i18n/messages/network/find-employers-search";

// The limits below repeat those of public.search_employers, which stays the authority and refuses again: 20 and 50 its
// page size, 1 to 100,000 workers.
export const FIND_EMPLOYERS_DEFAULT_LIMIT = 20;
const FIND_EMPLOYERS_MAX_LIMIT = 50;
const MAX_WORKERS = 100_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function optional<Output extends string>(schema: z.ZodType<Output, string>) {
  return z.string().trim().pipe(z.union([z.literal(""), schema]));
}

const filterFields = byLang((lang) => {
  const t = findEmployersSearchMessages(lang).errors;
  return {
    destination: optional(z.string().toUpperCase().regex(/^[A-Z]{2}$/, { error: t.destination })),
    industry: optional(z.string().toUpperCase().regex(/^[A-Z]$/, { error: t.industry })),
    occupation: optional(z.string().regex(/^\d{4}$/, { error: t.occupation })),
    min_workers: optional(
      z
        .string()
        .regex(/^\d+$/, { error: t.workers })
        .refine((value) => Number(value) >= 1 && Number(value) <= MAX_WORKERS, { error: t.workers }),
    ),
  };
});

type FilterName = keyof ReturnType<typeof filterFields>;

export type FindEmployersFilters = {
  destination?: string;
  industry?: string;
  occupation?: string;
  min_workers?: number;
  cursor?: string;
  limit: number;
};

export type FindEmployersFilterErrors = Partial<Record<FilterName | "cursor", string>>;

export const findEmployersFormSchema = byLang((lang) => z.object(filterFields(lang)));
export type FindEmployersFormInput = z.input<ReturnType<typeof findEmployersFormSchema>>;
type FindEmployersFormValues = z.output<ReturnType<typeof findEmployersFormSchema>>;

export function formFindEmployersFilters(values: Partial<FindEmployersFormValues>): FindEmployersFilters {
  return {
    destination: values.destination || undefined,
    industry: values.industry || undefined,
    occupation: values.occupation || undefined,
    min_workers: values.min_workers ? Number(values.min_workers) : undefined,
    limit: FIND_EMPLOYERS_DEFAULT_LIMIT,
  };
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

function parseLimit(value: string | undefined): number {
  if (value === undefined || !/^-?\d+$/.test(value.trim())) return FIND_EMPLOYERS_DEFAULT_LIMIT;
  return Math.min(Math.max(Number(value), 1), FIND_EMPLOYERS_MAX_LIMIT);
}

const urlFields = byLang((lang) => z.object(filterFields(lang)).partial());
const fieldNames = Object.keys(filterFields(defaultLocale)) as FilterName[];

// An address is shared and typed by hand, so a value that does not parse is dropped and reported under the name of its
// parameter, the others are kept; unknown parameters are ignored and the limit is clamped to 1..50.
export function parseFindEmployersParams(
  raw: RawParams,
  lang: Locale,
): { filters: FindEmployersFilters; errors: FindEmployersFilterErrors } {
  const errors: FindEmployersFilterErrors = {};
  const given: Record<string, string> = {};
  for (const name of fieldNames) {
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
  const filters: FindEmployersFilters = { ...formFindEmployersFilters(urlFields(lang).parse(given)), limit: parseLimit(first(raw.limit)) };
  const cursor = first(raw.cursor);
  if (cursor !== undefined) {
    if (UUID.test(cursor)) filters.cursor = cursor;
    else errors.cursor = findEmployersSearchMessages(lang).errors.cursor;
  }
  return { filters, errors };
}

const QUERY_ORDER = ["destination", "industry", "occupation", "min_workers", "cursor"] as const satisfies readonly (keyof FindEmployersFilters)[];

// The inverse of parseFindEmployersParams for a valid filter set; a limit equal to the default is not written.
export function findEmployersQuery(filters: FindEmployersFilters): string {
  const params = new URLSearchParams();
  for (const name of QUERY_ORDER) {
    const value = filters[name];
    if (value !== undefined) params.set(name, String(value));
  }
  if (filters.limit !== FIND_EMPLOYERS_DEFAULT_LIMIT) params.set("limit", String(filters.limit));
  return params.toString();
}

export function hasFindEmployersFilters(filters: FindEmployersFilters): boolean {
  return QUERY_ORDER.some((name) => name !== "cursor" && filters[name] !== undefined);
}

// The values the form shows for the filters in an address (without the page cursor).
export function findEmployersFormDefaults(query: string): FindEmployersFormInput {
  const { filters } = parseFindEmployersParams(Object.fromEntries(new URLSearchParams(query)), defaultLocale);
  return {
    destination: filters.destination ?? "",
    industry: filters.industry ?? "",
    occupation: filters.occupation ?? "",
    min_workers: filters.min_workers === undefined ? "" : String(filters.min_workers),
  };
}

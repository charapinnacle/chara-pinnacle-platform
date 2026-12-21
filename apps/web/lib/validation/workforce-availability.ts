import * as z from "zod";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { workforceAvailabilityMessages } from "@/lib/i18n/messages/network/workforce-availability";
import { workforceAvailabilityFreshnessMessages } from "@/lib/i18n/messages/network/workforce-availability-freshness";
import { workforceSkillsMessages } from "@/lib/i18n/messages/network/workforce-skills";
import { parseDate, todayUtc } from "@/lib/validation/passport";
import { skillFields } from "@/lib/workforce/skills";

// The same bounds as the workforce_availability checks and private.listing_available_from; the database stays the
// authority.
export const LISTING_MIN = 1;
export const LISTING_MAX = 100_000;
const DAY_MS = 86_400_000;

export {
  confirmedAgo,
  freshnessLabel,
  listingFreshness,
  type AvailabilityRules,
  type ListingFreshness,
} from "@/lib/workforce/freshness";

// What the form checks besides the values: the occupations and source countries of the partner's own profile and the
// date bound, both left to the database by the Server Action, and today (UTC).
export type ListingFormRules = {
  occupations?: readonly { code: string }[];
  countries?: readonly { code: string }[];
  maxDays?: number;
  today?: string;
};

function count(empty: string, range: string) {
  return z
    .string({ error: empty })
    .trim()
    .min(1, { error: empty, abort: true })
    .regex(/^\d+$/, { error: range, abort: true })
    .refine((value) => Number(value) >= LISTING_MIN && Number(value) <= LISTING_MAX, { error: range });
}

function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

export function listingFormSchema(rules: ListingFormRules, lang: Locale) {
  const t = workforceAvailabilityMessages(lang).errors;
  const range = t.wholeNumber(LISTING_MIN, LISTING_MAX);
  const today = rules.today ?? todayUtc();
  return z
    .object({
      occupation: z
        .string({ error: t.chooseOccupation })
        .trim()
        .min(1, { error: t.chooseOccupation, abort: true })
        .refine((code) => !rules.occupations || rules.occupations.some((item) => item.code === code), {
          error: t.occupationNotOffered,
        }),
      country: z
        .string({ error: t.chooseSourceCountry })
        .trim()
        .toUpperCase()
        .min(1, { error: t.chooseSourceCountry, abort: true })
        .refine((code) => !rules.countries || rules.countries.some((item) => item.code === code), {
          error: t.countryNotSourced,
        }),
      available: count(t.enterAvailable, range),
      monthlyCapacity: count(t.enterMonthly, range),
      availableFrom: z.string({ error: t.enterAvailableFrom }).trim(),
      ...skillFields(lang),
    })
    .check((context) => {
      const { availableFrom } = context.value;
      if (context.value.languageLevel !== "" && context.value.languageCode === "") {
        context.issues.push({
          code: "custom",
          input: context.value.languageCode,
          path: ["languageCode"],
          message: workforceSkillsMessages(lang).levelWithoutLanguage,
        });
      }
      const message =
        availableFrom === ""
          ? t.enterAvailableFrom
          : parseDate(availableFrom) === null
            ? t.validDate
            : rules.maxDays !== undefined && availableFrom > addDays(today, rules.maxDays)
              ? t.dateWithinDays(rules.maxDays)
              : null;
      if (message) context.issues.push({ code: "custom", input: availableFrom, path: ["availableFrom"], message });
    });
}

export type ListingInput = z.input<ReturnType<typeof listingFormSchema>>;

export const listingIdSchema = z.uuid();

// The warning next to Save when a profile change removes codes that availability listings name: the listings go with
// them (the foreign keys cascade). Null when nothing with listings is removed.
export function listingRemovalWarning(
  saved: readonly string[],
  current: readonly string[],
  counts: Readonly<Record<string, number>>,
  nameOf: (code: string) => string,
  lang: Locale,
): string | null {
  const removed = saved.filter((code) => !current.includes(code) && (counts[code] ?? 0) > 0);
  if (removed.length === 0) return null;
  const total = removed.reduce((sum, code) => sum + counts[code], 0);
  const names = new Intl.ListFormat(intlLocale(lang), { type: "conjunction" }).format(removed.map(nameOf));
  return workforceAvailabilityFreshnessMessages(lang).removalWarning(names, total);
}

// The listings confirmed longest ago first (they need the partner's attention), then by occupation and country.
export function sortListings<T extends { confirmedAt: string; occupation: string; country: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) =>
      a.confirmedAt.localeCompare(b.confirmedAt) || a.occupation.localeCompare(b.occupation) || a.country.localeCompare(b.country),
  );
}

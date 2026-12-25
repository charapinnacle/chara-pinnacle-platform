import { formatDate, workerCount } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { workforceAvailabilityFreshnessMessages } from "@/lib/i18n/messages/network/workforce-availability-freshness";

// Without zod, so that the client part of the partner dashboard does not load the validation library (bundle budget).

const DAY_MS = 86_400_000;

// The periods of the public settings workforce_listing_stale_days, workforce_confirm_reminder_days and
// workforce_available_from_max_days.
export type AvailabilityRules = { staleDays: number; reminderDays: number; maxDays: number };

export type ListingFreshness =
  | { state: "fresh"; ageDays: number }
  | { state: "due"; ageDays: number; daysLeft: number }
  | { state: "hidden"; ageDays: number };

// Where a listing stands: fresh, due for confirmation once it is reminderDays old (the reminder job uses the same
// period), hidden from everyone outside the partner once it is staleDays old, as the read policy decides.
export function listingFreshness(confirmedAt: string, now: Date, rules: AvailabilityRules): ListingFreshness {
  const ageDays = Math.max(0, Math.floor((now.getTime() - Date.parse(confirmedAt)) / DAY_MS));
  if (ageDays >= rules.staleDays) return { state: "hidden", ageDays };
  if (ageDays >= rules.reminderDays) return { state: "due", ageDays, daysLeft: rules.staleDays - ageDays };
  return { state: "fresh", ageDays };
}

// The days between the UTC calendar dates of the confirmation and now: a confirmation at 23:50 is "yesterday" ten minutes
// later, although less than a day has passed (ageDays, which decides the state, counts whole days).
function calendarDaysBetween(confirmedAt: string, now: Date): number {
  const day = (time: number) => Math.floor(time / DAY_MS);
  return Math.max(0, day(now.getTime()) - day(Date.parse(confirmedAt)));
}

export function confirmedAgo(confirmedAt: string, now: Date, lang: Locale): string {
  const t = workforceAvailabilityFreshnessMessages(lang);
  const daysAgo = calendarDaysBetween(confirmedAt, now);
  if (daysAgo === 0) return t.confirmedToday;
  const date = formatDate(confirmedAt, lang);
  return daysAgo === 1 ? t.confirmedYesterday(date) : t.confirmedDaysAgo(daysAgo, date);
}

// The words of the list: the badge of a listing hidden from search and the sentence that always says when it was last
// confirmed, with what to do when it needs confirming (FR-K3 AC1, AC6, AC10).
export function freshnessLabel(
  freshness: ListingFreshness,
  confirmedAt: string,
  now: Date,
  lang: Locale,
): { badge: string | null; text: string } {
  const t = workforceAvailabilityFreshnessMessages(lang);
  const ago = confirmedAgo(confirmedAt, now, lang);
  if (freshness.state === "hidden") return { badge: t.hiddenFromSearch, text: `${ago} ${t.confirmToShowAgain}` };
  if (freshness.state === "due") return { badge: null, text: `${ago} ${t.confirmWithin(freshness.daysLeft)}` };
  return { badge: null, text: ago };
}

// The workers of a listing as the available workforce search counts them (search_available_workforce: available now only
// when available_from is today or earlier in UTC): a listing that starts later says from when, never "available now".
export function availabilityText(
  listing: { available: number | string; monthlyCapacity: number | string; availableFrom: string },
  now: Date,
  lang: Locale,
): string {
  const t = workforceAvailabilityFreshnessMessages(lang);
  const available = workerCount(listing.available, lang);
  const monthly = workerCount(listing.monthlyCapacity, lang);
  return listing.availableFrom > now.toISOString().slice(0, 10)
    ? t.availableFrom(available, formatDate(listing.availableFrom, lang), monthly)
    : t.availableNow(available, monthly);
}

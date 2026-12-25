import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-availability-freshness.lt";
import ar from "#translations/network/workforce-availability-freshness.ar";
import pl from "#translations/network/workforce-availability-freshness.pl";
import cs from "#translations/network/workforce-availability-freshness.cs";
import de from "#translations/network/workforce-availability-freshness.de";

// The lines other pages share about an availability listing: when it was last confirmed and what to do, how many workers
// it offers, and the warning before a profile change deletes listings. A date parameter is already formatted.
export const en = {
  confirmedToday: "Confirmed today.",
  confirmedYesterday: (date: string) => `Confirmed yesterday, on ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `Confirmed ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} ago, on ${date}.`,
  hiddenFromSearch: "Hidden from search",
  confirmToShowAgain: "Confirm to show it again.",
  confirmWithin: (days: number) => `Confirm within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} to stay visible.`,
  availableNow: (available: string, monthly: string) => `${available} available now, ${monthly} per month`,
  availableFrom: (available: string, date: string, monthly: string) => `${available} available from ${date}, ${monthly} per month`,
  removalWarning: (names: string, total: number) =>
    `Removing ${names} also deletes ${formatCount(total, "en")} availability ${plural("en", total, { one: "listing", other: "listings" })}.`,
};

export const workforceAvailabilityFreshnessMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-availability-freshness.lt"),
  ar: () => import("./workforce-availability-freshness.ar"),
  pl: () => import("./workforce-availability-freshness.pl"),
  cs: () => import("./workforce-availability-freshness.cs"),
  de: () => import("./workforce-availability-freshness.de"),
});

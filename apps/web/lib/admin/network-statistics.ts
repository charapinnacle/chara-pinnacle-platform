import { formatDate } from "@/lib/i18n/format";
import { intlLocale, locales, type Locale } from "@/lib/i18n/locale";
import { networkStatisticsMessages } from "@/lib/i18n/messages/admin/network-statistics";
import type { NetworkStatisticsQuery } from "@/lib/validation/admin";

export type NetworkPeriod = NetworkStatisticsQuery["period"];

export type NetworkCount = { metric: string; periodStart: string; count: number | null };

export type NetworkFigureUnit = "count" | "percent" | "hours" | "ratio" | "date";

export type NetworkFigure = {
  metric: string;
  label: string | null;
  unit: NetworkFigureUnit;
  rangeFigure: boolean;
  value: number | null;
  base: number | null;
};

// statesFrom: the first day of the daily partner states; states of a period that ends before it are unknown, not hidden.
export type NetworkStatistics = { counts: NetworkCount[]; figures: NetworkFigure[]; minCount: number; statesFrom: string | null };

type MetricGroup = { heading: string; metrics: readonly { key: string; label: string }[] };

type Words = ReturnType<typeof networkStatisticsMessages>;

const partnerTypes = ["recruitment_company", "staffing_company"] as const;

const stateKeys = ["onboarding", "pending_review", "info_requested", "re_review", "listed", "declined", "active", "suspended"];

const typeMetrics = [
  "new",
  "decision_approve",
  "decision_request_info",
  "decision_decline",
  "onboarding",
  "pending_review",
  "info_requested",
  "re_review",
  "listed",
  "declined",
  "active",
  "suspended",
] as const satisfies readonly (keyof Words["typeMetrics"])[];

type Metric = keyof Words["metrics"];

const otherGroups: readonly { heading: Exclude<keyof Words["groups"], (typeof partnerTypes)[number]>; metrics: readonly Metric[] }[] = [
  {
    heading: "moderation",
    metrics: [
      "partner_suspensions",
      "partner_reinstatements",
      "partner_profiles_hidden",
      "partner_profile_reports",
      "appeals_lodged",
      "appeals_decided",
      "appeals_restored",
    ],
  },
  {
    heading: "searches",
    metrics: ["searches.recruitment", "searches.staffing", "searches.available_workforce", "partner_saves", "partner_follows"],
  },
  { heading: "jobOrders", metrics: ["requirements", "job_orders", "invitations", "responses", "selections", "submissions", "hires"] },
  { heading: "messaging", metrics: ["conversations", "messages"] },
  { heading: "findWorkers", metrics: ["worker_searches", "contact_requests", "contact_requests_accepted"] },
];

// The order and the words of the metrics of admin_network_counts (FR-S2, release 2a parts). A metric the database adds
// later (2b, 2c) and this list does not name is not shown until it is given words here.
export function networkMetricGroups(lang: Locale): readonly MetricGroup[] {
  const t = networkStatisticsMessages(lang);
  return [
    ...partnerTypes.map((type) => ({
      heading: t.groups[type],
      metrics: typeMetrics.map((key) => ({ key: `${type}.${key}`, label: t.typeMetrics[key] })),
    })),
    ...otherGroups.map(({ heading, metrics }) => ({
      heading: t.groups[heading],
      metrics: metrics.map((key) => ({ key, label: t.metrics[key] })),
    })),
  ];
}

// The groups and metrics the database returned: the job order, messaging and Find Workers metrics only while their
// release is on.
export function shownMetricGroups(counts: readonly NetworkCount[], lang: Locale): MetricGroup[] {
  const returned = new Set(counts.map((row) => row.metric));
  return networkMetricGroups(lang).flatMap((group) => {
    const metrics = group.metrics.filter((metric) => returned.has(metric.key));
    return metrics.length > 0 ? [{ ...group, metrics }] : [];
  });
}

// The words of a key figure; a plan row is named by its partner type and plan name. Unknown figures have none.
export function figureLabel(figure: NetworkFigure, lang: Locale): string | null {
  const t = networkStatisticsMessages(lang);
  if (figure.metric.startsWith("plan.")) {
    const type = figure.metric.split(".")[1];
    return isPartnerType(type) && figure.label ? t.planFigure(t.groups[type], figure.label) : null;
  }
  return Object.hasOwn(t.figures, figure.metric) ? t.figures[figure.metric as keyof Words["figures"]] : null;
}

function isPartnerType(type: string): type is (typeof partnerTypes)[number] {
  return (partnerTypes as readonly string[]).includes(type);
}

const formats = new Map(
  locales.map((lang) => [
    lang,
    {
      number: new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 1 }),
      ratio: new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 2 }),
      month: new Intl.DateTimeFormat(intlLocale(lang), { month: "long", year: "numeric", timeZone: "UTC" }),
    },
  ]),
);

function formatsOf(lang: Locale) {
  return formats.get(lang)!;
}

export function hiddenText(minCount: number, lang: Locale): string {
  return networkStatisticsMessages(lang).fewerThan(minCount);
}

export function countText(count: number | null, minCount: number, lang: Locale): string {
  return count === null ? hiddenText(minCount, lang) : formatsOf(lang).number.format(count);
}

// A share in per cent, as 88.2 %, with the decimal mark of the language.
export function percentText(value: number, lang: Locale): string {
  return networkStatisticsMessages(lang).percent(formatsOf(lang).number.format(value));
}

// A hidden figure says why without a count: the database hides a share whose part or rest is below the threshold even when
// its base is not (complementary suppression), so "based on fewer than 5" would be wrong next to a base of 7 elsewhere.
export function figureText(figure: NetworkFigure, minCount: number, lang: Locale): string {
  const t = networkStatisticsMessages(lang);
  const { number, ratio } = formatsOf(lang);
  if (figure.value === null) return t.notShown(minCount);
  switch (figure.unit) {
    case "percent":
      return percentText(figure.value, lang);
    case "hours":
      return t.hours(number.format(figure.value), figure.value);
    case "ratio":
      return ratio.format(figure.value);
    default:
      return number.format(figure.value);
  }
}

// The change from the previous period in words, only where both values are shown (FR-S2 AC7).
export function trendText(count: number | null, previous: number | null | undefined, lang: Locale): string {
  if (count === null || previous === null || previous === undefined) return "-";
  const t = networkStatisticsMessages(lang);
  const before = formatsOf(lang).number.format(previous);
  if (count > previous) return t.up(before);
  if (count < previous) return t.down(before);
  return t.same(before);
}

function isStateMetric(metric: string): boolean {
  const [type, key] = metric.split(".");
  return isPartnerType(type) && stateKeys.includes(key);
}

// A day of the statistics (a UTC date, as the form and the database give it) in the shared date format, as 1 March 2025.
export function dayLabel(day: string, lang: Locale): string {
  return formatDate(`${day}T00:00:00Z`, lang);
}

// The base of a shown figure; a hidden figure has none (the database hides its base too).
export function baseText(base: number | null, lang: Locale): string {
  return base === null ? "-" : formatsOf(lang).number.format(base);
}

// The last day of the UTC period that starts on periodStart.
export function periodEnd(periodStart: string, period: NetworkPeriod): string {
  const date = new Date(`${periodStart}T00:00:00Z`);
  if (period === "week") date.setUTCDate(date.getUTCDate() + 7);
  else date.setUTCMonth(date.getUTCMonth() + (period === "month" ? 1 : period === "quarter" ? 3 : 12));
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

// The database widens a range to whole periods; this is the range it counted.
export function countedRange(counts: readonly NetworkCount[], period: NetworkPeriod): { from: string; to: string } | null {
  if (counts.length === 0) return null;
  const starts = counts.map((row) => row.periodStart).sort();
  return { from: starts[0], to: periodEnd(starts[starts.length - 1], period) };
}

export function periodLabel(periodStart: string, period: NetworkPeriod, lang: Locale): string {
  const date = new Date(`${periodStart}T00:00:00Z`);
  const t = networkStatisticsMessages(lang);
  switch (period) {
    case "week":
      return t.weekOf(dayLabel(periodStart, lang));
    case "quarter":
      return t.quarter(Math.floor(date.getUTCMonth() / 3) + 1, date.getUTCFullYear());
    case "year":
      return String(date.getUTCFullYear());
    default:
      return formatsOf(lang).month.format(date);
  }
}

// unknown: a state of a period that ended before the first daily state was recorded; it reads "-", not "fewer than".
export type MetricRow = { periodStart: string; count: number | null; unknown: boolean; trend: string };

// The rows of one metric in period order, each with its trend against the period before it.
export function metricRows(
  counts: readonly NetworkCount[],
  metric: string,
  period: NetworkPeriod,
  statesFrom: string | null,
  lang: Locale,
): MetricRow[] {
  const state = isStateMetric(metric);
  const rows = counts.filter((row) => row.metric === metric).sort((a, b) => a.periodStart.localeCompare(b.periodStart));
  return rows.map((row, index) => ({
    periodStart: row.periodStart,
    count: row.count,
    unknown: state && (statesFrom === null || periodEnd(row.periodStart, period) < statesFrom) && row.count === null,
    trend: index === 0 ? "-" : trendText(row.count, rows[index - 1].count, lang),
  }));
}

// No metric of the range is shown: every count is below the threshold, which hides a zero and a small count alike, so the
// page says the counts are hidden rather than that nothing happened (FR-S2 AC9).
export function hasNoActivity(counts: readonly NetworkCount[]): boolean {
  return counts.every((row) => row.count === null);
}

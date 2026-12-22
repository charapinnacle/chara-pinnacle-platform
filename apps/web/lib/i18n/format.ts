import { intlLocale, locales, type Locale } from "./locale";

function perLocale<T>(make: (locale: string) => T): (lang: Locale) => T {
  const made = new Map(locales.map((lang) => [lang, make(intlLocale(lang))]));
  return (lang) => made.get(lang) ?? make(intlLocale(lang));
}

const countFormat = perLocale((locale) => new Intl.NumberFormat(locale));

// A count with the digit grouping of the language, as 45,210 or 45 210; every figure the pages show uses it.
export function formatCount(count: number, lang: Locale): string {
  return countFormat(lang).format(count);
}

// A number of workers: exact for the company's own listings, a range such as "10–24" as the database gives it to others.
export function workerCount(count: number | string, lang: Locale): string {
  return typeof count === "number" ? formatCount(count, lang) : count;
}

// The countries whose English short name takes "the" in a sentence ("in the Philippines").
const WITH_ARTICLE = new Set([
  "AE", "BS", "CD", "CF", "CK", "DO", "FK", "FO", "GB", "GM", "KM", "KY", "MH", "MP", "NL", "PH", "SB", "TC", "US", "VA", "VG", "VI",
]);

// The name of a country as it reads after an English preposition: "the Philippines", "Germany". English only: the other
// languages name a country as a label, never inside a sentence, because their nouns change with the case.
export function countryInSentence(code: string, name: string): string {
  return WITH_ARTICLE.has(code) ? `the ${name}` : name;
}

const dateFormat = perLocale((locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }));

// The UTC date, as 1 October 2026 (FR-H3); every long date of the pages uses it.
export function formatDate(iso: string, lang: Locale): string {
  return dateFormat(lang).format(new Date(iso));
}

// The months, January first, and the weekdays, Monday first, as a calendar names them. Where a short weekday is longer
// than six letters (Arabic writes the whole name) the calendar heads its columns with the one-letter forms.
export const calendarNames = perLocale((locale) => {
  const month = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
  const [long, short, narrow] = (["long", "short", "narrow"] as const).map((weekday) => new Intl.DateTimeFormat(locale, { weekday, timeZone: "UTC" }));
  // 1 January 2024 was a Monday.
  const days = Array.from({ length: 7 }, (_, index) => Date.UTC(2024, 0, 1 + index));
  const heading = days.some((day) => short.format(day).length > 6) ? narrow : short;
  return {
    months: Array.from({ length: 12 }, (_, index) => month.format(Date.UTC(2024, index, 1))),
    weekdays: days.map((day) => ({ short: heading.format(day), long: long.format(day) })),
  };
});

const dateTimeFormat = perLocale((locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short", timeZone: "UTC" }));

export function formatDateTime(iso: string, lang: Locale): string {
  return `${dateTimeFormat(lang).format(new Date(iso))} UTC`;
}

// The date part of a timestamp in UTC, as 2026-11-02.
export function formatIsoDate(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

const shortDateFormat = perLocale(
  (locale) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
);

// The form of the application dates, 3 Oct 2026 (FR-D7 AC6); every date of an application uses it.
export function formatShortDate(iso: string, lang: Locale): string {
  return shortDateFormat(lang).format(new Date(iso));
}

const relativeFormat = perLocale((locale) => new Intl.RelativeTimeFormat(locale, { numeric: "auto" }));

const relativeUnits: readonly [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 86_400],
  ["month", 30 * 86_400],
  ["week", 7 * 86_400],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

const JUST_NOW: Readonly<Record<Locale, string>> = {
  en: "just now",
  lt: "ką tik",
  ar: "الآن",
  pl: "przed chwilą",
  cs: "právě teď",
  de: "gerade eben",
};

// How long ago (or ahead) a moment is, in the largest whole unit, as "2 days ago", "yesterday" or "just now"; the page shows
// the exact date next to it in a time element.
export function formatRelative(iso: string, now: Date, lang: Locale): string {
  const seconds = (new Date(iso).getTime() - now.getTime()) / 1000;
  const found = relativeUnits.find(([, size]) => Math.abs(seconds) >= size);
  return found ? relativeFormat(lang).format(Math.round(seconds / found[1]), found[0]) : JUST_NOW[lang];
}

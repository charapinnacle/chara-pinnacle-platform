export const locales = ["en", "lt", "ar", "pl", "cs", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Each language by its own name, as the language switcher lists it.
export const localeNames: Readonly<Record<Locale, string>> = {
  en: "English",
  lt: "Lietuvių",
  ar: "العربية",
  pl: "Polski",
  cs: "Čeština",
  de: "Deutsch",
};

const UNPREFIXED_SEGMENTS = ["auth", "api"];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// The language of a route parameter or a path segment; anything else is the default.
export function asLocale(value: string | null | undefined): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}

// A browser set to "Always translate Lithuanian" turns the page a visitor just chose back into English, so our own
// translations are closed to it. English stays open: a visitor of a language we do not offer translates that page.
export function pageTranslate(lang: Locale): "no" | undefined {
  return lang === defaultLocale ? undefined : "no";
}

export function textDirection(lang: Locale): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}

// The locale Intl formats with: British English for dates such as 1 October 2026, and Western digits in Arabic, which
// salaries, phone numbers and references on the same page use too.
export function intlLocale(lang: Locale): string {
  if (lang === "en") return "en-GB";
  if (lang === "ar") return "ar-u-nu-latn";
  return lang;
}

// The language of a path ("/lt/jobs" gives lt), the default when the path has none.
export function pathLocale(pathname: string): Locale {
  return asLocale(pathname.split("/")[1]);
}

// The same page in another language: the first segment is swapped, the rest and the query string are kept.
export function localizedPath(pathname: string, lang: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  return isLocale(first) ? ["", lang, ...rest].join("/") : `/${lang}${pathname === "/" ? "" : pathname}`;
}

// The country of the region subtag of the most preferred language that names one in the list ("de-AT" gives AT), or ""
// when none does: a language alone ("de") or a numeric region ("es-419") says nothing about the country.
export function countryFromAcceptLanguage(header: string | null, countryCodes: readonly string[]): string {
  if (!header) return "";
  const ranked = header
    .split(",")
    .map((entry, index) => {
      const [tag, ...parameters] = entry.trim().split(";");
      const quality = parameters.map((parameter) => /^\s*q=([\d.]+)\s*$/.exec(parameter)?.[1]).find(Boolean);
      return { tag, quality: quality === undefined ? 1 : Number(quality), index };
    })
    .filter(({ quality }) => quality > 0)
    .toSorted((a, b) => b.quality - a.quality || a.index - b.index);
  for (const { tag } of ranked) {
    const region = tag.split("-").slice(1).find((subtag) => /^[A-Za-z]{2}$/.test(subtag))?.toUpperCase();
    if (region && countryCodes.includes(region)) return region;
  }
  return "";
}

// The language a visitor from a country (ISO 3166-1 alpha-2, as the host reports the connection's) sees first: the
// countries where it is spoken, and English everywhere else. Every page can be switched to another language.
const countryLocales: Readonly<Record<string, Locale>> = {
  LT: "lt",
  PL: "pl",
  CZ: "cs",
  ...Object.fromEntries(["DE", "AT", "CH", "LI", "LU"].map((country) => [country, "de" as const])),
  // The 22 member states of the Arab League.
  ...Object.fromEntries(
    ["AE", "BH", "DJ", "DZ", "EG", "IQ", "JO", "KM", "KW", "LB", "LY", "MA", "MR", "OM", "PS", "QA", "SA", "SD", "SO", "SY", "TN", "YE"].map(
      (country) => [country, "ar" as const],
    ),
  ),
};

export function countryLocale(country: string | null): Locale {
  const code = country?.toUpperCase() ?? "";
  return Object.hasOwn(countryLocales, code) ? countryLocales[code] : defaultLocale;
}

// A path that starts with a language the site does not have ("/fr/jobs") gets the language in its place: kept, it would
// become "/en/fr/jobs", which does not exist. No page has a top-level segment of two letters.
const LANGUAGE_TAG = /^[a-z]{2}(-[a-z]{2})?$/i;

export function localeRedirectPath(pathname: string, lang: Locale): string | null {
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first) || UNPREFIXED_SEGMENTS.includes(first)) return null;
  const rest = LANGUAGE_TAG.test(first) ? pathname.slice(first.length + 1) : pathname;
  return `/${lang}${rest === "/" ? "" : rest}`;
}

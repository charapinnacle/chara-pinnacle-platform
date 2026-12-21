import { describe, expect, it } from "vitest";
import { countryFromAcceptLanguage, countryLocale, localeRedirectPath } from "@/lib/i18n/locale";

describe("localeRedirectPath", () => {
  it("sends the root to the locale root", () => {
    expect(localeRedirectPath("/", "en")).toBe("/en");
  });

  it("prefixes paths that have no locale", () => {
    expect(localeRedirectPath("/jobs", "en")).toBe("/en/jobs");
    expect(localeRedirectPath("/legal/terms", "en")).toBe("/en/legal/terms");
  });

  it("leaves paths that already carry a supported locale", () => {
    expect(localeRedirectPath("/en", "en")).toBeNull();
    expect(localeRedirectPath("/en/jobs", "en")).toBeNull();
  });

  it("leaves auth and api routes unprefixed", () => {
    expect(localeRedirectPath("/auth/callback", "en")).toBeNull();
    expect(localeRedirectPath("/api/health", "en")).toBeNull();
  });

  it("does not treat a path that only starts with an exempt word as exempt", () => {
    expect(localeRedirectPath("/authors", "en")).toBe("/en/authors");
    expect(localeRedirectPath("/english", "en")).toBe("/en/english");
  });

  it("puts the default locale in place of a language the site does not have", () => {
    expect(localeRedirectPath("/fr/jobs", "en")).toBe("/en/jobs");
    expect(localeRedirectPath("/es", "en")).toBe("/en");
    expect(localeRedirectPath("/es/", "en")).toBe("/en");
    expect(localeRedirectPath("/de-AT/legal/terms", "en")).toBe("/en/legal/terms");
  });

  it("opens an address without a language in the visitor's", () => {
    expect(localeRedirectPath("/", "lt")).toBe("/lt");
    expect(localeRedirectPath("/jobs/7", "ar")).toBe("/ar/jobs/7");
    expect(localeRedirectPath("/fr/jobs", "pl")).toBe("/pl/jobs");
    expect(localeRedirectPath("/en/jobs", "de")).toBeNull();
  });
});

describe("countryLocale", () => {
  it("gives the language spoken in the country", () => {
    expect(countryLocale("LT")).toBe("lt");
    expect(countryLocale("PL")).toBe("pl");
    expect(countryLocale("CZ")).toBe("cs");
    for (const country of ["DE", "AT", "CH", "LI", "LU"]) expect(countryLocale(country), country).toBe("de");
    for (const country of ["AE", "SA", "QA", "KW", "BH", "OM", "EG", "JO", "MA", "YE"]) expect(countryLocale(country), country).toBe("ar");
  });

  it("gives English for every other country, no country and anything else", () => {
    for (const country of ["PK", "PH", "US", "GB", "FR", "IN", "TR", "IR"]) expect(countryLocale(country), country).toBe("en");
    expect(countryLocale(null)).toBe("en");
    expect(countryLocale("")).toBe("en");
    expect(countryLocale("__proto__")).toBe("en");
    expect(countryLocale("lt")).toBe("lt");
  });
});

describe("countryFromAcceptLanguage", () => {
  const codes = ["AT", "DE", "FR", "GB", "TW", "US"];

  it("takes the region of the first language that names a country of the list", () => {
    expect(countryFromAcceptLanguage("de-DE,de;q=0.9,en;q=0.8", codes)).toBe("DE");
    expect(countryFromAcceptLanguage("en-GB", codes)).toBe("GB");
    expect(countryFromAcceptLanguage("de-at", codes)).toBe("AT");
    expect(countryFromAcceptLanguage("zh-Hant-TW", codes)).toBe("TW");
  });

  it("follows the quality values rather than the order, and skips a language the person refuses", () => {
    expect(countryFromAcceptLanguage("fr-FR;q=0.5, de-DE;q=0.9", codes)).toBe("DE");
    expect(countryFromAcceptLanguage("de-DE;q=0, fr-FR;q=0.4", codes)).toBe("FR");
  });

  it("goes on to the next language when a region is not in the list or is not a country", () => {
    expect(countryFromAcceptLanguage("es-419,es-XX,fr-FR", codes)).toBe("FR");
    expect(countryFromAcceptLanguage("en-ZZ, en-US", codes)).toBe("US");
  });

  it("chooses nothing for a language without a region, a wildcard or no header", () => {
    expect(countryFromAcceptLanguage("de", codes)).toBe("");
    expect(countryFromAcceptLanguage("*", codes)).toBe("");
    expect(countryFromAcceptLanguage("", codes)).toBe("");
    expect(countryFromAcceptLanguage(null, codes)).toBe("");
  });
});

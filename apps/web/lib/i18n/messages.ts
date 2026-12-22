import { asLocale, intlLocale, locales, type Locale } from "./locale";

// A translation has the shape of the English text: the same keys, and a function wherever English has one, with the same
// parameters.
export type Translation<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly (infer U)[]
      ? readonly Translation<U>[]
      : { readonly [K in keyof T]: Translation<T[K]> };

export type Catalog<T> = { readonly en: T } & { readonly [L in Exclude<Locale, "en">]: Translation<T> };

export type Messages<T> = ((lang: string) => Translation<T>) & { readonly catalog: Catalog<T> };

// The texts of one part of the site in every language, read as messages(lang); a language the site does not have reads
// English. TypeScript refuses a language that misses a key of the English text, and tests/unit/messages.test.ts checks
// the rest (empty texts, tags, parameters).
export function defineMessages<T>(catalog: Catalog<T>): Messages<T> {
  return Object.assign((lang: string) => catalog[asLocale(lang)] as Translation<T>, { catalog });
}

const pluralRules = new Map(locales.map((lang) => [lang, new Intl.PluralRules(intlLocale(lang))]));

export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

// The form of a text for a count, by the plural rules of the language: Arabic has six forms, Polish, Czech and Lithuanian
// three or four, English two. A form a translation leaves out reads as other.
export function plural(lang: Locale, count: number, forms: PluralForms): string {
  return forms[pluralRules.get(lang)?.select(count) ?? "other"] ?? forms.other;
}

// One value per language, made once: a zod schema whose messages are in the page's language, built the first time a
// language asks for it.
export function byLang<T>(make: (lang: Locale) => T): (lang: string) => T {
  const made = new Map<Locale, T>();
  return (lang) => {
    const key = asLocale(lang);
    if (!made.has(key)) made.set(key, make(key));
    return made.get(key)!;
  };
}

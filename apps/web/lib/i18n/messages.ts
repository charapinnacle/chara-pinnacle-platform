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

export type Catalog<T> = { readonly en: T } & { readonly [L in Exclude<Locale, "en">]?: Translation<T> };

type Other = Exclude<Locale, "en">;
type Loaders<T> = { readonly [L in Other]: () => Promise<{ default: Translation<T> }> };

export type Messages<T> = ((lang: string) => Translation<T>) & { readonly catalog: Catalog<T> };

// The texts of one part of the site, read as messages(lang); a language the site does not have reads English. English is
// in the module, every other language in its own file (x.lt.ts), imported through "#translations/*": the server and the
// tests get every language, a browser an empty module (package.json "imports"), so it fetches only its page's language,
// as soon as the module loads. TypeScript refuses a language that misses a key of the English text, and
// tests/unit/messages.test.ts checks the rest (empty texts, tags, parameters).
export function defineMessages<T>(en: T, languages: { readonly [L in Other]: Translation<T> | undefined }, loaders: Loaders<T>): Messages<T> {
  const catalog: { en: T } & { [L in Other]?: Translation<T> } = { en };
  for (const lang of locales) if (lang !== "en" && languages[lang]) catalog[lang] = languages[lang];
  const pending = new Map<Other, Promise<unknown>>();
  const load = (lang: Other) => {
    if (!pending.has(lang)) {
      // A file that cannot be fetched leaves its part of the page in English, rather than without a page.
      const file = loaders[lang]().then((module) => module.default, () => en as Translation<T>);
      pending.set(lang, file.then((texts) => (catalog[lang] = texts)));
    }
    return pending.get(lang)!;
  };
  const page = typeof document === "undefined" ? "en" : asLocale(document.documentElement.lang);
  if (page !== "en" && !catalog[page]) void load(page);
  return Object.assign(
    (lang: string) => {
      const key = asLocale(lang);
      if (key === "en") return en as Translation<T>;
      const texts = catalog[key];
      // Until its file has arrived a language suspends the render that asks for it. The promise is thrown, not read with
      // use(): React replays a component that use() suspended, and fails (error 467) when the replay, which finds the
      // texts there, does not call use() again.
      // ponytail: called outside a render (an event handler) before then, it throws the promise there. The page's
      // language is fetched when the module loads, so it is there.
      if (!texts) throw load(key);
      return texts;
    },
    { catalog },
  );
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

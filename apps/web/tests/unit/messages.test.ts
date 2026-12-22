import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/locale";
import type { Messages } from "@/lib/i18n/messages";

// Every text module of lib/i18n/messages, by its path.
const modules = import.meta.glob<Record<string, unknown>>("../../lib/i18n/messages/**/*.ts", { eager: true });

const catalogs = Object.entries(modules).flatMap(([path, exports]) =>
  Object.entries(exports).flatMap(([name, value]) =>
    typeof value === "function" && "catalog" in value ? [{ name: `${path.replace("../../lib/i18n/messages/", "")} ${name}`, catalog: (value as Messages<unknown>).catalog as Record<string, unknown> }] : [],
  ),
);

type Leaf = { path: string; value: unknown };

function leaves(value: unknown, path = ""): Leaf[] {
  if (typeof value === "string" || typeof value === "function") return [{ path, value }];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, `${path}[${index}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
  return [{ path, value }];
}

// A function is called with 2 for each parameter: every parameter of a text is a count or a short value.
function sample(value: unknown): string {
  return typeof value === "function" ? String((value as (...args: unknown[]) => unknown)(...Array<unknown>(value.length).fill(2))) : String(value);
}

const tags = (text: string) => [...text.matchAll(/<\/?(\w+)>/g)].map(([tag]) => tag).sort();

describe("the texts of every language", () => {
  it("are found", () => {
    expect(catalogs.length).toBeGreaterThan(0);
  });

  describe.each(catalogs)("$name", ({ catalog }) => {
    const english = new Map(leaves(catalog.en).map(({ path, value }) => [path, value]));

    it.each(locales.filter((lang) => lang !== "en"))("%s has every key of English and no other", (lang) => {
      const own = new Map(leaves(catalog[lang]).map(({ path, value }) => [path, value]));
      expect([...english.keys()].filter((key) => !own.has(key)), "missing").toEqual([]);
      expect([...own.keys()].filter((key) => !english.has(key)), "not in English").toEqual([]);
    });

    it.each(locales)("%s has a non-empty text, the same parameters and the same tags as English for every key", (lang) => {
      const problems: string[] = [];
      for (const { path, value } of leaves(catalog[lang])) {
        const source = english.get(path);
        if (source === undefined) continue;
        if (typeof value !== typeof source) problems.push(`${path}: ${typeof value} where English has ${typeof source}`);
        else if (typeof value === "function" && value.length !== (source as () => string).length) problems.push(`${path}: ${value.length} parameters where English has ${(source as () => string).length}`);
        let text: string;
        try {
          text = sample(value);
        } catch (error) {
          problems.push(`${path}: ${String(error)}`);
          continue;
        }
        if (text.trim() === "") problems.push(`${path}: empty`);
        if (tags(text).join() !== tags(sample(source)).join()) problems.push(`${path}: tags ${tags(text).join()} where English has ${tags(sample(source)).join()}`);
      }
      expect(problems).toEqual([]);
    });

    it.each(locales.filter((lang) => lang !== "en"))("%s translates every sentence of three words or more", (lang) => {
      const untranslated = leaves(catalog[lang]).filter(({ path, value }) => {
        const text = sample(value);
        return text === sample(english.get(path)) && /\p{L}+\s+\p{L}+\s+\p{L}+/u.test(text.replace(/<[^>]+>/g, ""));
      });
      expect(untranslated.map(({ path }) => path)).toEqual([]);
    });
  });
});

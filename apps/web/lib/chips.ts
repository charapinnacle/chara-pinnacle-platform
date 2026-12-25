import { formatCount } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { plural, type PluralForms } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";

// The plural forms of the noun in the language of the page: { one: "country", other: "countries" } in English.
export type Noun = PluralForms;

// "2 of 3 countries" when the plan limits the list, "2 countries" otherwise.
export function chosenCount(count: number, limit: number | null, noun: Noun, lang: Locale): string {
  const word = plural(lang, limit ?? count, noun);
  return limit === null ? `${formatCount(count, lang)} ${word}` : formsMessages(lang).countOf(formatCount(count, lang), formatCount(limit, lang), word);
}

import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";

// The industries editor of the console. The bounds mirror admin_save_industry, which checks them again.
export const SEARCH_WORD_MAX = 60;
export const SEARCH_WORDS_MAX = 100;

export type AdminIndustry = { code: string; name: string; synonyms: string[] };

// Separated by commas or lines, trimmed, without empty ones, and each once whatever its case.
export function searchWords(text: string): string[] {
  const seen = new Set<string>();
  return text
    .split(/[,\n\r\t]/)
    .map((word) => word.trim())
    .filter((word) => {
      const key = word.toLowerCase();
      if (word === "" || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export const industryFormSchema = byLang((lang) => {
  const t = referenceDataMessages(lang).errors;
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, { error: t.nameTooShort })
      .max(120, { error: t.nameTooLong })
      .refine((value) => !/\p{Cc}/u.test(value), { error: t.nameControl }),
    searchWords: z
      .string()
      .refine((text) => searchWords(text).length <= SEARCH_WORDS_MAX, { error: t.tooManyWords(SEARCH_WORDS_MAX) })
      .refine((text) => searchWords(text).every((word) => word.length <= SEARCH_WORD_MAX && !/\p{Cc}/u.test(word)), {
        error: t.wordTooLong(SEARCH_WORD_MAX),
      }),
  });
});

export type IndustryFormValues = z.input<ReturnType<typeof industryFormSchema>>;

// An empty code adds an industry.
export const industryInputSchema = byLang((lang) =>
  industryFormSchema(lang).extend({ code: z.union([z.literal(""), z.string().regex(/^[A-Z]$/)]) }),
);

export type IndustryInput = z.input<ReturnType<typeof industryInputSchema>>;

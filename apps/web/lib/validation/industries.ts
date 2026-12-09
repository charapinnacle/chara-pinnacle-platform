import * as z from "zod";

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

export const industryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(120, { error: "Name must be 120 characters or fewer." })
    .refine((value) => !/\p{Cc}/u.test(value), { error: "Name cannot contain control characters." }),
  searchWords: z
    .string()
    .refine((text) => searchWords(text).length <= SEARCH_WORDS_MAX, { error: `Enter at most ${SEARCH_WORDS_MAX} search words.` })
    .refine((text) => searchWords(text).every((word) => word.length <= SEARCH_WORD_MAX && !/\p{Cc}/u.test(word)), {
      error: `Each search word can have at most ${SEARCH_WORD_MAX} characters.`,
    }),
});

export type IndustryFormValues = z.input<typeof industryFormSchema>;

// An empty code adds an industry.
export const industryInputSchema = industryFormSchema.extend({ code: z.union([z.literal(""), z.string().regex(/^[A-Z]$/)]) });

export type IndustryInput = z.input<typeof industryInputSchema>;

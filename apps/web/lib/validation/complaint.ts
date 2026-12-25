import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { complaintMessages } from "@/lib/i18n/messages/reports/complaint";
import { checkFileIn } from "@/lib/validation/documents";
import { characters } from "@/lib/utils";

type Category = Database["public"]["Enums"]["report_category"];

// The same limits as submit_complaint; the database stays the authority.
export const COMPLAINT_DETAILS_MAX_CHARS = 2000;
export const COMPLAINT_OUTCOME_MAX_CHARS = 1000;
export const COMPLAINT_FILES_MAX = 3;
export const COMPLAINT_BUCKET = "complaint-files";
const REFERENCE_MAX_CHARS = 300;
// Today in the time zone furthest ahead of UTC, so that nobody's own "today" counts as the future.
const FURTHEST_AHEAD_MS = 14 * 60 * 60 * 1000;

const categories = [
  "misleading_or_fraud",
  "fee_demanded_from_worker",
  "harassment",
  "discrimination",
  "privacy_violation",
  "account_access",
  "decision_challenge",
  "billing_or_refund",
  "technical_problem",
  "other",
] as const satisfies readonly Category[];

// The kinds of complaint of the Complaints and Dispute Process, in the words of the person complaining.
export function complaintCategoryOptions(lang: Locale): { value: Category; label: string }[] {
  const labels = complaintMessages(lang).categories;
  return categories.map((value) => ({ value, label: labels[value] }));
}

type FileInfo = { name: string; size: number; type: string };

const fileInfoSchema = z.object({ name: z.string(), size: z.number(), type: z.string() });

const complaintSchemas = byLang((lang) => {
  const t = complaintMessages(lang);
  const fields = {
    category: z.string({ error: t.chooseCategory }).pipe(z.enum(categories, { error: t.chooseCategory })),
    details: z
      .string({ error: t.describe })
      .trim()
      .refine((value) => characters(value) >= 20, { error: t.describeMore })
      .refine((value) => characters(value) <= COMPLAINT_DETAILS_MAX_CHARS, { error: t.useAtMost(COMPLAINT_DETAILS_MAX_CHARS) }),
    outcome: z
      .string({ error: t.sayOutcome })
      .trim()
      .refine((value) => characters(value) >= 5, { error: t.sayOutcome })
      .refine((value) => characters(value) <= COMPLAINT_OUTCOME_MAX_CHARS, { error: t.useAtMost(COMPLAINT_OUTCOME_MAX_CHARS) }),
    incidentOn: z
      .string()
      .refine((value) => value === "" || (/^\d{4}-\d{2}-\d{2}$/.test(value) && value >= "2000-01-01" && Date.parse(value) <= Date.now() + FURTHEST_AHEAD_MS), {
        error: t.dateNotFuture,
      }),
    reference: z.string().trim().max(REFERENCE_MAX_CHARS, { error: t.useAtMost(REFERENCE_MAX_CHARS) }),
    goodFaith: z.boolean().refine((value) => value, { error: t.confirmGoodFaith }),
  };
  const acceptableFile = fileInfoSchema.check(checkFileIn(lang));

  // The files are one field of the form, so each refusal is said on it, with the name of the file it is about.
  function checkFiles(context: z.core.ParsePayload<readonly FileInfo[]>) {
    const issue = (message: string) => context.issues.push({ code: "custom", input: context.value, message });
    if (context.value.length > COMPLAINT_FILES_MAX) issue(t.tooManyFiles(COMPLAINT_FILES_MAX));
    for (const { name, size, type } of context.value) {
      const result = acceptableFile.safeParse({ name, size, type });
      if (!result.success) issue(`${name}: ${result.error.issues[0]?.message ?? t.fileRefused}`);
    }
  }

  return {
    // What the browser form checks: the chosen files themselves.
    form: z.object({ ...fields, files: z.array(z.instanceof(File)).check(checkFiles) }),
    // What the Server Action receives: the same fields and only the name, size and type of each file.
    input: z.object({ ...fields, files: z.array(fileInfoSchema).check(checkFiles) }),
  };
});

export const complaintFormSchema = (lang: Locale) => complaintSchemas(lang).form;
export const complaintInputSchema = (lang: Locale) => complaintSchemas(lang).input;

export type ComplaintFormInput = z.input<ReturnType<typeof complaintFormSchema>>;
export type ComplaintInput = z.input<ReturnType<typeof complaintInputSchema>>;

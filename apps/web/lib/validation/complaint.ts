import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { checkFile } from "@/lib/validation/documents";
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

// The kinds of complaint of the Complaints and Dispute Process, in the words of the person complaining.
export const complaintCategoryOptions = [
  { value: "misleading_or_fraud", label: "A fake job, a scam or false information" },
  { value: "fee_demanded_from_worker", label: "Someone asked me to pay a fee" },
  { value: "harassment", label: "Harassment" },
  { value: "discrimination", label: "Discrimination" },
  { value: "privacy_violation", label: "Misuse of my data or access to my account by someone else" },
  { value: "account_access", label: "I cannot use my account" },
  { value: "decision_challenge", label: "A decision about my account or my content" },
  { value: "billing_or_refund", label: "Billing or a refund" },
  { value: "technical_problem", label: "Something on the site does not work" },
  { value: "other", label: "Something else" },
] as const satisfies readonly { value: Category; label: string }[];

const categories = complaintCategoryOptions.map((option) => option.value) as [Category, ...Category[]];

const CATEGORY_MESSAGE = "Choose what your complaint is about.";

const fields = {
  category: z.string({ error: CATEGORY_MESSAGE }).pipe(z.enum(categories, { error: CATEGORY_MESSAGE })),
  details: z
    .string({ error: "Describe what happened." })
    .trim()
    .refine((value) => characters(value) >= 20, { error: "Describe what happened in at least 20 characters." })
    .refine((value) => characters(value) <= COMPLAINT_DETAILS_MAX_CHARS, { error: `Use at most ${COMPLAINT_DETAILS_MAX_CHARS} characters.` }),
  outcome: z
    .string({ error: "Say what you would like us to do." })
    .trim()
    .refine((value) => characters(value) >= 5, { error: "Say what you would like us to do." })
    .refine((value) => characters(value) <= COMPLAINT_OUTCOME_MAX_CHARS, { error: `Use at most ${COMPLAINT_OUTCOME_MAX_CHARS} characters.` }),
  incidentOn: z
    .string()
    .refine((value) => value === "" || (/^\d{4}-\d{2}-\d{2}$/.test(value) && value >= "2000-01-01" && Date.parse(value) <= Date.now() + FURTHEST_AHEAD_MS), {
      error: "Choose a date that is not in the future.",
    }),
  reference: z.string().trim().max(REFERENCE_MAX_CHARS, { error: `Use at most ${REFERENCE_MAX_CHARS} characters.` }),
  goodFaith: z.boolean().refine((value) => value, { error: "Confirm that your complaint is accurate and made in good faith." }),
};

const TOO_MANY_FILES = `Attach up to ${COMPLAINT_FILES_MAX} files.`;

type FileInfo = { name: string; size: number; type: string };

const fileInfoSchema = z.object({ name: z.string(), size: z.number(), type: z.string() });
const acceptableFile = fileInfoSchema.check(checkFile);

// The files are one field of the form, so each refusal is said on it, with the name of the file it is about.
function checkFiles(context: z.core.ParsePayload<readonly FileInfo[]>) {
  const issue = (message: string) => context.issues.push({ code: "custom", input: context.value, message });
  if (context.value.length > COMPLAINT_FILES_MAX) issue(TOO_MANY_FILES);
  for (const { name, size, type } of context.value) {
    const result = acceptableFile.safeParse({ name, size, type });
    if (!result.success) issue(`${name}: ${result.error.issues[0]?.message ?? "This file cannot be attached."}`);
  }
}

// What the browser form checks: the chosen files themselves.
export const complaintFormSchema = z.object({ ...fields, files: z.array(z.instanceof(File)).check(checkFiles) });

export type ComplaintFormInput = z.input<typeof complaintFormSchema>;

// What the Server Action receives: the same fields and only the name, size and type of each file.
export const complaintInputSchema = z.object({ ...fields, files: z.array(fileInfoSchema).check(checkFiles) });

export type ComplaintInput = z.input<typeof complaintInputSchema>;

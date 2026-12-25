import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { jobValidationMessages } from "@/lib/i18n/messages/company/jobs-validation";
import { workforceSubmissionMessages } from "@/lib/i18n/messages/network/workforce-submission";
import { characters } from "@/lib/utils";
import { CONTROL_CHARACTER, LINE_BREAKS_AND_TABS } from "@/lib/validation/job";

// The bounds of submit_candidate (FR-O4 Data and validation); the database stays the authority.
export const CANDIDATE_EMAIL_MAX = 254;
export const SUBMISSION_NOTE_MAX = 1_000;

// English, for the pages not yet in other languages; a translated page reads workforceSubmissionMessages(lang).
// The address is trimmed and lower-cased as submit_candidate stores it; the note is plain text, kept as typed after
// trimming.
export const submitCandidateFormSchemaIn = byLang((lang) => {
  const t = workforceSubmissionMessages(lang);
  return z.object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, { error: t.candidateEmailRequired })
      .max(CANDIDATE_EMAIL_MAX, { error: t.candidateEmailTooLong })
      .pipe(z.email({ error: t.candidateEmailInvalid })),
    note: z
      .string()
      .trim()
      .refine((value) => characters(value) <= SUBMISSION_NOTE_MAX, { error: t.noteTooLong(SUBMISSION_NOTE_MAX) })
      .refine((value) => !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, "")), {
        error: jobValidationMessages(lang).noControlCharacters,
      }),
  });
});

export const submitCandidateFormSchema = submitCandidateFormSchemaIn(defaultLocale);

export type SubmitCandidateFormInput = z.input<typeof submitCandidateFormSchema>;
export type SubmitCandidateFormOutput = z.output<typeof submitCandidateFormSchema>;

// The candidate's answer: none or some of their own documents (at most documentsMax, the apply limit approve_submission
// shares), and the consent to the sharing notice for this submission (NFR-C4).
export function approveFormSchema(documentsMax: number, lang: Locale) {
  const t = workforceSubmissionMessages(lang);
  return z.object({
    documentIds: z
      .array(z.uuid())
      .transform((ids) => [...new Set(ids)])
      .refine((ids) => ids.length <= documentsMax, { error: t.documentsAtMost(documentsMax) }),
    consent: z.boolean({ error: t.shareConsentRequired }).refine(Boolean, { error: t.shareConsentRequired }),
  });
}

export type ApproveFormInput = z.input<ReturnType<typeof approveFormSchema>>;
export type ApproveFormOutput = z.output<ReturnType<typeof approveFormSchema>>;

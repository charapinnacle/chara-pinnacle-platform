import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { isApplicationStatus } from "@/lib/applications/presentation";
import type { Locale } from "@/lib/i18n/locale";
import { applyFormMessages } from "@/lib/i18n/messages/worker/apply-form";

type ApplicationStatus = Database["public"]["Enums"]["application_status"];

export type ApplyLimits = { coverNoteMaxChars: number; documentsMax: number };

// The form and the Server Action parse with this schema. The limits are the settings of the database, so the text the
// form quotes is the limit apply_to_job enforces. The note is plain text, kept as typed after trimming.
export function applyFormSchema({ coverNoteMaxChars, documentsMax }: ApplyLimits, lang: Locale) {
  const t = applyFormMessages(lang).errors;
  return z.object({
    coverNote: z.string().trim().max(coverNoteMaxChars, { error: t.coverNoteTooLong(coverNoteMaxChars) }),
    documentIds: z
      .array(z.uuid())
      .transform((ids) => [...new Set(ids)])
      .refine((ids) => ids.length <= documentsMax, { error: t.tooManyDocuments(documentsMax) }),
    consent: z.boolean({ error: t.consentRequired }).refine(Boolean, { error: t.consentRequired }),
  });
}

// What the Server Action sends on: a note that is empty after trimming is no note.
export function applyInputSchema(limits: ApplyLimits, lang: Locale) {
  return applyFormSchema(limits, lang).transform(({ coverNote, documentIds }) => ({
    coverNote: coverNote === "" ? null : coverNote,
    documentIds,
  }));
}

export type ApplyFormInput = z.input<ReturnType<typeof applyFormSchema>>;

// The list of the candidate's applications is addressed by ?stage= and ?page=: a value that is not one of the stored
// stages, or a page that is not a number from 1 to 999, falls back to every stage and the first page.
export function parseApplicationListParams(params: Record<string, unknown>): { stage: ApplicationStatus | null; page: number } {
  const { stage, page } = params;
  return {
    stage: isApplicationStatus(stage) ? stage : null,
    page: typeof page === "string" && /^[1-9]\d{0,2}$/.test(page) ? Number(page) : 1,
  };
}

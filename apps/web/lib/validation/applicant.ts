import * as z from "zod";
import { type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { applicantsValidationMessages } from "@/lib/i18n/messages/company/applicants-validation";

export const employerStages = ["shortlisted", "interview", "offer", "hired", "rejected"] as const;

function stageIn(lang: Locale) {
  const error = applicantsValidationMessages(lang).chooseStage;
  return z.string({ error }).pipe(z.enum(employerStages, { error }));
}

// The wording of the decline reasons is fixed text of the application, not user data (FR-E2, FR-E3): the candidate sees it
// in the journey tracker. The wording is reviewed with legal, as all text the candidate reads. The note sent is this
// English text whatever the language of the employer's page, which names the reason in its own language.
const declineReasonTexts = {
  position_filled: "Position filled",
  qualifications_not_matching: "Qualifications do not match the requirements of this role",
} as const;

export const declineReasonOptionsIn = byLang((lang) => {
  const labels = applicantsValidationMessages(lang).declineReasons;
  return [
    ...(Object.keys(declineReasonTexts) as (keyof typeof declineReasonTexts)[]).map((value) => ({ value, label: labels[value] })),
    { value: "other", label: labels.other },
  ];
});

// What the Server Action parses: the length of the note is the setting of the database, which set_application_status
// enforces, so the action does not repeat the number. A decline carries a reason, which is its note (1 to 1000
// characters, visible to the candidate).
export const stageChangeInputSchema = byLang((lang) =>
  z
    .object({ status: stageIn(lang), note: z.string().trim() })
    .refine((value) => value.status !== "rejected" || value.note !== "", {
      path: ["note"],
      error: applicantsValidationMessages(lang).enterReason,
    }),
);

// The form offers the templates for a decline and turns the choice into the note; the limit it quotes is the database's.
// The note field is shown, and its length checked, only when its text is what is sent: not for a decline by template. A
// submitted candidate's decline needs a longer reason (reasonMinChars, FR-O5 AC3).
export function stageChangeFormSchema(noteMaxChars: number, reasonMinChars = 1, lang: Locale) {
  const t = applicantsValidationMessages(lang);
  return z
    .object({ status: stageIn(lang), reason: z.string(), note: z.string().trim() })
    .superRefine((value, context) => {
      const template = value.status === "rejected" && value.reason !== "other";
      if (template && !Object.hasOwn(declineReasonTexts, value.reason)) {
        context.addIssue({ code: "custom", path: ["reason"], message: t.chooseReason });
      } else if (value.status === "rejected" && !template && value.note === "") {
        context.addIssue({ code: "custom", path: ["note"], message: t.enterReason });
      } else if (value.status === "rejected" && !template && value.note.length < reasonMinChars) {
        context.addIssue({ code: "custom", path: ["note"], message: t.reasonMin(reasonMinChars) });
      }
      if (!template && value.note.length > noteMaxChars) {
        context.addIssue({ code: "custom", path: ["note"], message: t.noteMax(noteMaxChars) });
      }
    })
    .transform(({ status, reason, note }) => ({
      status,
      reason,
      note: status === "rejected" && reason !== "other" ? declineReasonTexts[reason as keyof typeof declineReasonTexts] : note,
    }));
}

const BULK_MAX = 100;

export const bulkSelectionSchemaIn = byLang((lang) => {
  const error = applicantsValidationMessages(lang).selectionRange(BULK_MAX);
  return z.array(z.uuid(), { error }).min(1, { error }).max(BULK_MAX, { error });
});

// What the Server Action of a bulk change parses: the target and the reason of one change, for up to 100 applications.
export const bulkActionInputSchema = byLang((lang) =>
  z
    .object({ applicationIds: bulkSelectionSchemaIn(lang), status: stageIn(lang), note: z.string().trim() })
    .refine((value) => value.status !== "rejected" || value.note !== "", {
      path: ["note"],
      error: applicantsValidationMessages(lang).enterReason,
    }),
);

export type StageChangeInput = z.input<ReturnType<typeof stageChangeInputSchema>>;
export type StageChangeFormValues = z.input<ReturnType<typeof stageChangeFormSchema>>;
export type StageChangeFormOutput = z.output<ReturnType<typeof stageChangeFormSchema>>;
export type BulkActionInput = z.input<ReturnType<typeof bulkActionInputSchema>>;

// Mirrors the check of application_notes.body. A note is plain text: it is stored and shown as typed.
export const NOTE_MAX_CHARS = 2000;

export const noteInputSchema = byLang((lang) => {
  const t = applicantsValidationMessages(lang);
  return z.object({
    body: z.string().trim().min(1, { error: t.enterNote }).max(NOTE_MAX_CHARS, { error: t.noteMax(NOTE_MAX_CHARS) }),
  });
});

export type NoteInput = z.input<ReturnType<typeof noteInputSchema>>;

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import type { ReviewSubject } from "@/components/applicants/review-subject";
import { addInternalNote } from "@/lib/actions/applicant-review";
import { addSubmissionInternalNote } from "@/lib/actions/submission-pipeline";
import { characterCount } from "@/lib/i18n/character-count";
import { applicantsStageMessages } from "@/lib/i18n/messages/company/applicants-stage";
import { useLang } from "@/lib/i18n/use-lang";
import { NOTE_MAX_CHARS, noteInputSchema, type NoteInput } from "@/lib/validation/applicant";
import { SUBMISSION_NOTE_MAX_CHARS, submissionNoteInputSchemaIn } from "@/lib/validation/submission-pipeline";

const NOTE_ID = "internal-note-body";

// A submitted candidate's note may be longer (submission_notes.body, FR-O5) and is hidden from the partner as well.
export function NoteForm({ slug, subject, visibility }: { slug: string; subject: ReviewSubject; visibility: string }) {
  const lang = useLang();
  const t = applicantsStageMessages(lang).note;
  const submission = subject.kind === "submission";
  const maxChars = submission ? SUBMISSION_NOTE_MAX_CHARS : NOTE_MAX_CHARS;
  const form = useForm<NoteInput>({
    resolver: zodResolver(submission ? submissionNoteInputSchemaIn(lang) : noteInputSchema(lang)),
    defaultValues: { body: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notAdded });
  const length = useWatch({ control, name: "body" }).length;

  function add(values: NoteInput) {
    return submit(
      () => (submission ? addSubmissionInternalNote(slug, subject.id, values) : addInternalNote(slug, subject.id, values)),
      (result) => {
        if (result.done) {
          reset();
          toast({ title: t.added });
        } else if (result.message) {
          toastError(t.notAdded, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-3" onSubmit={handleSubmit(add)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ body: NOTE_ID }} />
      <TextareaField
        control={control}
        name="body"
        id={NOTE_ID}
        label={t.label}
        description={t.help(visibility, characterCount(length, maxChars, lang))}
      />
      <div>
        <FormButton type="submit" busy={formState.isSubmitting} className="w-full sm:w-auto">
          {t.add}
        </FormButton>
      </div>
    </form>
  );
}

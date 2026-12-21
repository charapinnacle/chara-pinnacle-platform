"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import type { ReviewSubject } from "@/components/applicants/review-subject";
import { changeApplicantStage } from "@/lib/actions/applicants";
import { changeSubmissionStage } from "@/lib/actions/submission-pipeline";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import type { Database } from "@chara-pinnacle/db-types";
import { characterCount } from "@/lib/i18n/character-count";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { applicantsStageMessages } from "@/lib/i18n/messages/company/applicants-stage";
import { useLang } from "@/lib/i18n/use-lang";
import {
  declineReasonOptionsIn,
  stageChangeFormSchema,
  type StageChangeFormOutput,
  type StageChangeFormValues,
} from "@/lib/validation/applicant";

export type StageChangeProps = {
  slug: string;
  subject: ReviewSubject;
  applicantName: string;
  targets: Database["public"]["Enums"]["application_status"][];
  noteMaxChars: number;
  initialStatus?: Database["public"]["Enums"]["application_status"];
  reasonMinChars?: number;
};

const ids = { status: "stage-change-status", reason: "stage-change-reason", note: "stage-change-note" } as const;

// Two steps in one dialog: choose the stage and write the note, or for Not selected choose the reason, then check what
// will be sent. Nothing is applied before the second step is confirmed; a refusal closes the dialog and shows a toast,
// which a dialog would hide.
export function StageChangeForm({
  slug,
  subject,
  applicantName,
  targets,
  noteMaxChars,
  initialStatus,
  reasonMinChars,
  onClose,
}: StageChangeProps & { onClose: () => void }) {
  const lang = useLang();
  const t = applicantsStageMessages(lang);
  const { stageNotChanged, stageChangedTo } = applicantsBoardMessages(lang);
  const schema = useMemo(() => stageChangeFormSchema(noteMaxChars, reasonMinChars, lang), [noteMaxChars, reasonMinChars, lang]);
  const form = useForm<StageChangeFormValues, undefined, StageChangeFormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { status: initialStatus ?? "", reason: "", note: "" },
    shouldFocusError: false,
  });
  const [review, setReview] = useState<StageChangeFormOutput | null>(null);
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: stageNotChanged });
  const noteLength = useWatch({ control, name: "note" }).length;
  const status = useWatch({ control, name: "status" });
  const reason = useWatch({ control, name: "reason" });
  const declining = status === "rejected";
  const noteLabel = declining ? t.otherReasonLabel : t.noteLabel;

  function confirm(values: StageChangeFormOutput) {
    return submit(
      () =>
        subject.kind === "submission"
          ? changeSubmissionStage(slug, subject.id, { status: values.status, note: values.note })
          : changeApplicantStage(slug, subject.id, { status: values.status, note: values.note }),
      (result) => {
        if (result.done) {
          onClose();
          toast({ title: stageChangedTo(applicationStatusLabel(values.status, lang)) });
        } else if (result.errors) {
          setReview(null);
        } else if (result.message) {
          onClose();
          toastError(stageNotChanged, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-5" onSubmit={handleSubmit(review ? confirm : setReview)}>
      {review ? (
        <>
          <dl className="grid gap-3">
            <div className="grid gap-0.5">
              <dt className="text-small text-muted-foreground">{t.applicant}</dt>
              <dd className="font-medium wrap-anywhere">{applicantName}</dd>
            </div>
            <div className="grid gap-0.5">
              <dt className="text-small text-muted-foreground">{t.newStage}</dt>
              <dd className="font-medium">{applicationStatusLabel(review.status, lang)}</dd>
            </div>
            <div className="grid gap-0.5">
              <dt className="text-small text-muted-foreground">
                {review.status === "rejected" ? t.reasonLabel : t.noteLabel}
              </dt>
              <dd className="wrap-anywhere whitespace-pre-line">{review.note === "" ? t.noNote : review.note}</dd>
            </div>
          </dl>
          {review.status === "rejected" ? (
            <Notice tone="info">{t.notSelectedFinal}</Notice>
          ) : (
            <Notice tone="info">{t.toldByEmail}</Notice>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <FormButton type="button" variant="secondary" className="w-full" onClick={() => setReview(null)}>
              {t.back}
            </FormButton>
            <FormButton type="submit" busy={formState.isSubmitting}>
              {t.confirm}
            </FormButton>
          </div>
        </>
      ) : (
        <>
          <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
          <SelectField
            control={control}
            name="status"
            id={ids.status}
            label={t.newStage}
            placeholder={t.chooseStage}
            options={targets.map((value) => ({ value, label: applicationStatusLabel(value, lang) }))}
          />
          {declining ? (
            <SelectField
              control={control}
              name="reason"
              id={ids.reason}
              label={t.reasonLabel}
              placeholder={t.chooseReason}
              options={declineReasonOptionsIn(lang)}
            />
          ) : null}
          {!declining || reason === "other" ? (
            <TextareaField
              control={control}
              name="note"
              id={ids.note}
              label={noteLabel}
              description={(declining ? t.noteHelp : t.noteHelpOptional)(characterCount(noteLength, noteMaxChars, lang))}
            />
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <FormButton type="button" variant="secondary" className="w-full" onClick={onClose}>
              {t.cancel}
            </FormButton>
            <FormButton type="submit">{t.review}</FormButton>
          </div>
        </>
      )}
    </form>
  );
}

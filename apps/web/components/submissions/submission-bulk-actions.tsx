"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toastError } from "@/components/feedback/toast-store";
import { ErrorSummary, type ErrorSummaryItem } from "@/components/forms/error-summary";
import { FormButton } from "@/components/forms/form-button";
import { TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { Card } from "@/components/layout/card";
import type { PipelineRow } from "@/components/submissions/submission-pipeline";
import { bulkChangeSubmissionStage } from "@/lib/actions/submission-pipeline";
import { characterCount } from "@/lib/i18n/character-count";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { submissionPipelineMessages } from "@/lib/i18n/messages/network/submission-pipeline";
import { useLang } from "@/lib/i18n/use-lang";
import {
  bulkSelectionSchemaIn,
  declineReasonOptionsIn,
  employerStages,
  stageChangeFormSchema,
  type StageChangeFormOutput,
  type StageChangeFormValues,
} from "@/lib/validation/applicant";
import { SUBMISSION_REASON_MIN_CHARS } from "@/lib/validation/submission-pipeline";

export type SubmissionBulkActionsProps = {
  slug: string;
  shortlisting: boolean;
  noteMaxChars: number;
  selected: PipelineRow[];
  onMoved: (ids: ReadonlySet<string>) => void;
};

type Review = { values: StageChangeFormOutput; rows: PipelineRow[] };
type Result = { moved: number; skipped: { id: string; name: string; message: string }[] };

const ids = { status: "submission-bulk-status", reason: "submission-bulk-reason", note: "submission-bulk-note", selection: "submission-bulk-selected" } as const;

// The bulk action of FR-O5 AC8: every target is offered whatever the selected candidates' stages are, the confirmation
// lists each candidate with the partner and says that withdrawn candidates and moves the stage does not allow are
// skipped, and the summary counts the moved and the skipped.
export function SubmissionBulkActions({ slug, shortlisting, noteMaxChars, selected, onMoved }: SubmissionBulkActionsProps) {
  const lang = useLang();
  const labels = submissionLabels(lang);
  const t = submissionPipelineMessages(lang).bulk;
  const router = useRouter();
  const [review, setReview] = useState<Review | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [confirming, setConfirming] = useState(false);
  const schema = useMemo(() => stageChangeFormSchema(noteMaxChars, SUBMISSION_REASON_MIN_CHARS, lang), [noteMaxChars, lang]);
  const form = useForm<StageChangeFormValues, undefined, StageChangeFormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { status: "", reason: "", note: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, setError } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notChanged });
  const status = useWatch({ control, name: "status" });
  const reason = useWatch({ control, name: "reason" });
  const noteLength = useWatch({ control, name: "note" }).length;
  const declining = status === "rejected";
  const options = employerStages
    .filter((value) => value !== "shortlisted" || shortlisting)
    .map((value) => ({
      value,
      label: value === "rejected" ? t.decline(labels.employer[value]) : t.moveTo(labels.employer[value]),
    }));

  const items: ErrorSummaryItem[] = [
    ...(["status", "reason", "note"] as const).flatMap((name) => {
      const error = formState.errors[name];
      return error ? [{ key: name, message: String(error.message), targetId: ids[name] }] : [];
    }),
    ...(formState.errors.root?.selection?.message
      ? [{ key: "selection", message: formState.errors.root.selection.message, targetId: ids.selection }]
      : []),
  ];

  function startReview(values: StageChangeFormOutput) {
    const check = bulkSelectionSchemaIn(lang).safeParse(selected.map((row) => row.id));
    if (check.success) {
      setReview({ values, rows: selected });
      return;
    }
    const [issue] = check.error.issues;
    setError("root.selection", { message: issue.code === "too_big" ? t.selectionRange(Number(issue.maximum)) : t.selectFirst });
  }

  async function confirm() {
    if (!review) return;
    const { values, rows: chosen } = review;
    setConfirming(true);
    await submit(
      () => bulkChangeSubmissionStage(slug, { submissionIds: chosen.map((row) => row.id), status: values.status, note: values.note }),
      (response) => {
        setReview(null);
        if (response.summary) {
          const names = new Map(chosen.map((row) => [row.id, row.candidateName]));
          onMoved(new Set(response.summary.moved));
          setResult({
            moved: response.summary.moved.length,
            skipped: response.summary.skipped.map((item) => ({ ...item, name: names.get(item.id) ?? labels.candidateFallback })),
          });
          router.refresh();
        } else if (response.message) {
          toastError(t.notChanged, response.message);
        }
      },
    );
    setConfirming(false);
  }

  return (
    <Card as="section" aria-label={t.label} className="gap-4">
      <form noValidate className="grid gap-4" onSubmit={handleSubmit(startReview)}>
        <ErrorSummary
          ref={summaryRef}
          items={items}
          onSelect={(key) => {
            if (key === "selection") document.getElementById(ids.selection)?.focus();
            else form.setFocus(key as FieldPath<StageChangeFormValues>);
          }}
        />
        <p id={ids.selection} tabIndex={-1} role="status" className="font-medium outline-none">
          {t.selected(selected.length)}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            control={control}
            name="status"
            id={ids.status}
            label={t.action}
            placeholder={selected.length === 0 ? t.selectFirst : t.chooseAction}
            options={options}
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
        </div>
        {!declining || reason === "other" ? (
          <TextareaField
            control={control}
            name="note"
            id={ids.note}
            label={declining ? t.otherReasonLabel : t.noteLabel}
            description={
              declining
                ? t.reasonHelp(SUBMISSION_REASON_MIN_CHARS, characterCount(noteLength, noteMaxChars, lang))
                : t.noteHelp(characterCount(noteLength, noteMaxChars, lang))
            }
          />
        ) : null}
        <FormButton type="submit" className="w-full sm:w-auto sm:justify-self-start" disabled={selected.length === 0}>
          {t.review}
        </FormButton>
      </form>
      {result ? (
        <Notice tone="info" role="status" className="grid gap-2">
          <p className="font-medium">
            {t.result(result.moved, result.skipped.length)}
          </p>
          {result.skipped.length > 0 ? (
            <ul className="grid list-disc gap-1 ps-5">
              {result.skipped.map((item) => (
                <li key={item.id} className="wrap-anywhere">
                  {item.name}: {item.message}
                </li>
              ))}
            </ul>
          ) : null}
          <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={() => setResult(null)}>
            {t.dismiss}
          </FormButton>
        </Notice>
      ) : null}

      <ModalDialog open={review !== null} onClose={() => setReview(null)} title={t.reviewTitle} closeOnBackdrop>
        {review ? (
          <>
            <div className="grid gap-1.5">
              <p className="text-small text-muted-foreground">
                {t.candidates(review.rows.length)}
              </p>
              <div role="region" aria-label={t.selectedCandidates} tabIndex={0} className="max-h-56 overflow-y-auto rounded-lg border p-3">
                <ul className="grid gap-1">
                {review.rows.map((row) => (
                  <li key={row.id} className="flex flex-wrap justify-between gap-x-3 text-body">
                    <span className="font-medium wrap-anywhere">
                      {row.candidateName} <span className="font-normal text-muted-foreground">({labels.submittedBy(row.partnerName)})</span>
                    </span>
                    <span className="text-muted-foreground">{labels.employer[row.status]}</span>
                  </li>
                ))}
                </ul>
              </div>
            </div>
            <dl className="grid gap-3">
              <div className="grid gap-0.5">
                <dt className="text-small text-muted-foreground">{t.newStage}</dt>
                <dd className="font-medium">{labels.employer[review.values.status]}</dd>
              </div>
              <div className="grid gap-0.5">
                <dt className="text-small text-muted-foreground">{t.visibleToCandidate}</dt>
                <dd className="wrap-anywhere whitespace-pre-line">{review.values.note === "" ? t.noNote : review.values.note}</dd>
              </div>
            </dl>
            <Notice tone="info">{t.skipped}</Notice>
            <div className="grid gap-3 sm:grid-cols-2">
              <FormButton type="button" variant="secondary" className="w-full" onClick={() => setReview(null)}>
                {t.cancel}
              </FormButton>
              <FormButton type="button" busy={confirming} onClick={confirm}>
                {t.confirm}
              </FormButton>
            </div>
          </>
        ) : null}
      </ModalDialog>
    </Card>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { BulkResultSummary, BulkReviewBody, type BulkResult, type BulkReview } from "@/components/applicants/bulk-review";
import { useBulkSelection, type SelectableRow } from "@/components/applicants/bulk-selection";
import { toastError } from "@/components/feedback/toast-store";
import { ErrorSummary, type ErrorSummaryItem } from "@/components/forms/error-summary";
import { FormButton } from "@/components/forms/form-button";
import { TextareaField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { Card } from "@/components/layout/card";
import { bulkChangeApplicantStage } from "@/lib/actions/applicants";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import { allowedTargets } from "@/lib/applications/stage-machine";
import { characterCount } from "@/lib/i18n/character-count";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { applicantsStageMessages } from "@/lib/i18n/messages/company/applicants-stage";
import { useLang } from "@/lib/i18n/use-lang";
import {
  bulkSelectionSchemaIn,
  declineReasonOptionsIn,
  employerStages,
  stageChangeFormSchema,
  type StageChangeFormOutput,
  type StageChangeFormValues,
} from "@/lib/validation/applicant";

export type BulkToolbarProps = { slug: string; shortlisting: boolean; noteMaxChars: number };

const ids = { status: "bulk-status", reason: "bulk-reason", note: "bulk-note", selection: "bulk-selected" } as const;

function targets(lang: Locale) {
  const t = applicantsStageMessages(lang).bulk;
  return employerStages.map((value) => {
    const stage = applicationStatusLabel(value, lang);
    return { value, label: value === "rejected" ? t.decline(stage) : t.moveTo(stage) };
  });
}

// The actions offered are the moves every ticked applicant may make, the same ones "Change stage" offers on a single
// applicant, so that the list never offers a stage the database would refuse for all of them.
function sharedTargets(statuses: SelectableRow["status"][], shortlisting: boolean, lang: Locale) {
  if (statuses.length === 0) return [];
  const allowed = statuses.map((status) => new Set<string>(allowedTargets(status, "employer", { shortlisting })));
  return targets(lang).filter((target) => allowed.every((set) => set.has(target.value)));
}

// Bulk change of stage or decline for the applicants ticked in the list or on the board. Review checks the form and opens
// the confirmation; only Confirm sends anything. The database judges every applicant on its own, so the summary reports
// the ones it refused, and those stay ticked.
export function BulkToolbarForm({ slug, shortlisting, noteMaxChars }: BulkToolbarProps) {
  const router = useRouter();
  const lang = useLang();
  const t = applicantsStageMessages(lang);
  const { stageNotChanged } = applicantsBoardMessages(lang);
  const selection = useBulkSelection();
  const selected = selection?.selected ?? [];
  const schema = useMemo(() => stageChangeFormSchema(noteMaxChars, undefined, lang), [noteMaxChars, lang]);
  const form = useForm<StageChangeFormValues, undefined, StageChangeFormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { status: "", reason: "", note: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, setError } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: stageNotChanged });
  const [review, setReview] = useState<BulkReview | null>(null);
  const [result, setResult] = useState<BulkResult | null>(null);
  const [confirming, setConfirming] = useState(false);
  const status = useWatch({ control, name: "status" });
  const reason = useWatch({ control, name: "reason" });
  const noteLength = useWatch({ control, name: "note" }).length;
  const declining = status === "rejected";
  const statusKey = [...new Set(selected.map((row) => row.status))].sort().join(",");
  const options = useMemo(
    () => sharedTargets(statusKey ? (statusKey.split(",") as SelectableRow["status"][]) : [], shortlisting, lang),
    [statusKey, shortlisting, lang],
  );
  useEffect(() => {
    if (status && !options.some((option) => option.value === status)) form.setValue("status", "");
  }, [options, status, form]);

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
    if (check.success) setReview({ values, rows: selected });
    else setError("root.selection", { message: check.error.issues[0].message });
  }

  async function confirm() {
    if (!review) return;
    const { values, rows } = review;
    setConfirming(true);
    await submit(
      () => bulkChangeApplicantStage(slug, { applicationIds: rows.map((row) => row.id), status: values.status, note: values.note }),
      (response) => {
        setReview(null);
        if (response.summary) {
          const names = new Map(rows.map((row) => [row.id, row.name]));
          selection?.deselect(response.summary.updated);
          setResult({
            updated: response.summary.updated.length,
            refused: response.summary.refused.map((item) => ({ ...item, name: names.get(item.id) ?? t.bulk.applicant })),
          });
          router.refresh();
        } else if (response.message) {
          toastError(stageNotChanged, response.message);
        }
      },
    );
    setConfirming(false);
  }

  return (
    <Card as="section" aria-label={t.bulk.label} className="gap-4">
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
          {t.bulk.selected(selected.length)}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            control={control}
            name="status"
            id={ids.status}
            label={t.bulk.action}
            placeholder={selected.length === 0 ? t.bulk.selectFirst : options.length === 0 ? t.bulk.noActionFits : t.bulk.chooseAction}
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
            description={(declining ? t.bulk.noteHelp : t.bulk.noteHelpOptional)(characterCount(noteLength, noteMaxChars, lang))}
          />
        ) : null}
        <FormButton type="submit" className="w-full sm:w-auto sm:justify-self-start" disabled={selected.length === 0}>
          {t.review}
        </FormButton>
      </form>
      {result ? <BulkResultSummary result={result} onDismiss={() => setResult(null)} /> : null}
      <ModalDialog open={review !== null} onClose={() => setReview(null)} title={t.bulk.reviewTitle} closeOnBackdrop>
        {review ? (
          <BulkReviewBody review={review} busy={confirming} onCancel={() => setReview(null)} onConfirm={confirm} />
        ) : null}
      </ModalDialog>
    </Card>
  );
}

import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import type { SelectableRow } from "@/components/applicants/bulk-selection";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import { applicantsStageMessages } from "@/lib/i18n/messages/company/applicants-stage";
import { useLang } from "@/lib/i18n/use-lang";
import type { StageChangeFormOutput } from "@/lib/validation/applicant";

export type BulkReview = { values: StageChangeFormOutput; rows: SelectableRow[] };

type BulkReviewBodyProps = { review: BulkReview; busy: boolean; onCancel: () => void; onConfirm: () => void };

// The confirmation step: every selected applicant with the stage they are in now, the target and the text the candidates
// will read. Nothing has been sent when this is shown.
export function BulkReviewBody({ review, busy, onCancel, onConfirm }: BulkReviewBodyProps) {
  const lang = useLang();
  const t = applicantsStageMessages(lang);
  const { values, rows } = review;
  const declining = values.status === "rejected";
  return (
    <>
      <div className="grid gap-1.5">
        <p className="text-small text-muted-foreground">
          {t.bulk.applicants(rows.length)}
        </p>
        <div role="region" aria-label={t.bulk.selectedApplicants} tabIndex={0} className="max-h-56 overflow-y-auto rounded-lg border p-3">
          <ul className="grid gap-1">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap justify-between gap-x-3 text-body">
              <span className="font-medium wrap-anywhere">{row.name}</span>
              <span className="text-muted-foreground">{applicationStatusLabel(row.status, lang)}</span>
            </li>
          ))}
          </ul>
        </div>
      </div>
      <dl className="grid gap-3">
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.newStage}</dt>
          <dd className="font-medium">{applicationStatusLabel(values.status, lang)}</dd>
        </div>
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.bulk.visibleToCandidate}</dt>
          <dd className="wrap-anywhere whitespace-pre-line">{values.note === "" ? t.noNote : values.note}</dd>
        </div>
      </dl>
      <Notice tone="info">
        {declining ? t.bulk.notSelectedFinal : t.bulk.toldByEmail}
      </Notice>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" className="w-full" onClick={onCancel}>
          {t.cancel}
        </FormButton>
        <FormButton type="button" busy={busy} onClick={onConfirm}>
          {t.confirm}
        </FormButton>
      </div>
    </>
  );
}

export type BulkResult = { updated: number; refused: { id: string; name: string; message: string }[] };

// The report: how many were changed and each refused applicant with the reason, until it is dismissed.
export function BulkResultSummary({ result, onDismiss }: { result: BulkResult; onDismiss: () => void }) {
  const t = applicantsStageMessages(useLang());
  return (
    <Notice tone="info" role="status" className="grid gap-2">
      <p className="font-medium">
        {t.bulk.result(result.updated, result.refused.length)}
      </p>
      {result.refused.length > 0 ? (
        <ul className="grid list-disc gap-1 ps-5">
          {result.refused.map((item) => (
            <li key={item.id} className="wrap-anywhere">
              {item.name}: {item.message}
            </li>
          ))}
        </ul>
      ) : null}
      <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={onDismiss}>
        {t.bulk.dismiss}
      </FormButton>
    </Notice>
  );
}

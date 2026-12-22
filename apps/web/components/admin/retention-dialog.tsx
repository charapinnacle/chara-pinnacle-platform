"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FocusOnMount } from "@/components/admin/focus-on-mount";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveRetentionPolicy } from "@/lib/actions/retention";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { retentionMessages } from "@/lib/i18n/messages/admin/retention";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { periodText, retentionFormSchema, type RetentionForm, type RetentionPolicy } from "@/lib/validation/retention";

// Changes one retention period with a reason (FR-S3 AC10). The new period is confirmed before it is saved; a shorter one
// says that older records go at the next daily run.
export function RetentionDialog({ policy }: { policy: RetentionPolicy }) {
  const [open, setOpen] = useState(false);
  const t = retentionMessages(useLang());
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto" onClick={() => setOpen(true)}>
        {rich(t.change(policy.label), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={policy.label}>
        <PeriodForm policy={policy} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function PeriodForm({ policy, onClose }: { policy: RetentionPolicy; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = retentionMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<RetentionForm>({
    resolver: zodResolver(retentionFormSchema(lang)),
    defaultValues: { days: String(policy.days), reason: "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit, getValues, setError } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const [confirming, setConfirming] = useState<number | null>(null);
  const ids = { days: `retention-${policy.entity}-days`, reason: `retention-${policy.entity}-reason` };
  const confirmId = `retention-${policy.entity}-confirm`;

  function onReview(values: RetentionForm) {
    const next = Number(values.days.trim());
    if (next === policy.days) {
      setError("root.server", { type: "server", message: t.nothingChanged });
      return;
    }
    setConfirming(next);
  }

  function onConfirm(next: number) {
    return submit(
      () => saveRetentionPolicy({ entity: policy.entity, days: next, reason: getValues("reason") }),
      (result) => {
        if (result.done) {
          onClose();
          toast({ title: t.saved(policy.label), description: t.now(periodText(next, lang)) });
          router.refresh();
          return;
        }
        setConfirming(null);
        if (result.message) toastError(t.failure, result.message);
      },
    );
  }

  if (confirming !== null) {
    return (
      <div className="grid gap-4">
        <FocusOnMount targetId={confirmId} />
        <p id={confirmId} tabIndex={-1} className="text-body font-medium focus:outline-none">
          {t.changeLine(policy.label, periodText(policy.days, lang), periodText(confirming, lang))}
        </p>
        {confirming < policy.days ? (
          <Notice tone="warning" role="status">
            {t.shorterWarning}
          </Notice>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" onClick={() => setConfirming(null)}>
            {t.back}
          </FormButton>
          <FormButton type="button" busy={formState.isSubmitting} onClick={() => void handleSubmit(() => onConfirm(confirming))()}>
            {t.save}
          </FormButton>
        </div>
      </div>
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onReview)}>
      <p className="text-small text-muted-foreground">{policy.description}</p>
      <FormErrorSummary form={form} ids={ids} />
      <InputField
        control={control}
        name="days"
        id={ids.days}
        label={t.periodInDays}
        description={t.daysHint}
        inputMode="numeric"
        autoComplete="off"
      />
      <TextareaField control={control} name="reason" id={ids.reason} label={common.reasonForChange} description={common.reasonHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit">{t.reviewChange}</FormButton>
      </div>
    </form>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { removeLimitOverride } from "@/lib/actions/plan-editor";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { removeOverrideFormSchema, type RemoveOverrideForm } from "@/lib/validation/plan-editor";

type RemoveOverrideProps = { organizationId: string; organizationName: string; limitKey: string; limitLabel: string };

// Removes an override; the plan limit applies again at once (FR-R2, states Active -> Removed).
export function RemoveOverrideDialog(props: RemoveOverrideProps) {
  const [open, setOpen] = useState(false);
  const lang = useLang();
  const t = planMessages(lang);
  // English reads the label inside a sentence ("the members override"); the other languages quote it as a name.
  const limit = lang === "en" ? props.limitLabel.toLowerCase() : props.limitLabel;
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto" onClick={() => setOpen(true)}>
        {rich(t.removeOverrideOf(limit, props.organizationName), { sr: (chunk) => <span className="sr-only normal-case">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.removeTitle}>
        <RemoveForm {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function RemoveForm({ organizationId, organizationName, limitKey, limitLabel, onClose }: RemoveOverrideProps & { onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = planMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<RemoveOverrideForm>({
    resolver: zodResolver(removeOverrideFormSchema(lang)),
    defaultValues: { reason: "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.removeFailure });
  const reasonId = `remove-override-${limitKey}-reason`;

  function onSubmit(values: RemoveOverrideForm) {
    return submit(
      () => removeLimitOverride({ organizationId, limitKey, reason: values.reason }),
      (result) => {
        if (result.message) toastError(t.removeFailure, result.message);
        if (!result.done) return;
        onClose();
        toast({ title: t.removed });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-body">{t.removeIntro(limitLabel, organizationName)}</p>
      <FormErrorSummary form={form} ids={{ reason: reasonId }} />
      <TextareaField control={control} name="reason" id={reasonId} label={common.reasonForChange} description={common.reasonHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit" variant="destructive" busy={formState.isSubmitting}>
          {t.removeOverride}
        </FormButton>
      </div>
    </form>
  );
}

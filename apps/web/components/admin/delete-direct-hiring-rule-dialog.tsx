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
import { deleteDirectHiringRule } from "@/lib/actions/direct-hiring-rules";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { directHiringRulesMessages } from "@/lib/i18n/messages/admin/direct-hiring-rules";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { deleteRuleFormSchemaIn, type DeleteRuleForm, type DirectHiringRule } from "@/lib/validation/direct-hiring-rules";

// Deletes a rule after confirmation (FR-Q5 AC10, AC12): the dialog says what applies to the country afterwards.
export function DeleteDirectHiringRuleDialog({ rule }: { rule: DirectHiringRule }) {
  const [open, setOpen] = useState(false);
  const t = directHiringRulesMessages(useLang());
  const pair = `${rule.sourceName}, ${rule.destinationName ?? t.allDestinations}`;
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {rich(t.remove.button(pair), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.remove.title(pair)}>
        {open ? <DeleteForm rule={rule} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function DeleteForm({ rule, onClose }: { rule: DirectHiringRule; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = directHiringRulesMessages(lang);
  const form = useForm<DeleteRuleForm>({ resolver: zodResolver(deleteRuleFormSchemaIn(lang)), defaultValues: { reason: "" }, shouldFocusError: true });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.remove.failure });
  const reasonId = `delete-rule-${rule.id}-reason`;

  function onSubmit(values: DeleteRuleForm) {
    return submit(
      () => deleteDirectHiringRule({ id: rule.id, reason: values.reason }),
      (result) => {
        if (result.message) toastError(t.remove.failure, result.message);
        if (!result.done) return;
        onClose();
        toast({ title: t.remove.done });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-body">
        {rule.destinationCountry
          ? t.remove.consequencePair(rule.sourceName, rule.destinationName ?? rule.destinationCountry)
          : t.remove.consequenceSource(rule.sourceName)}
      </p>
      <FormErrorSummary form={form} ids={{ reason: reasonId }} />
      <TextareaField control={control} name="reason" id={reasonId} label={adminMessages(lang).reasonForChange} description={adminMessages(lang).reasonHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" variant="destructive" busy={formState.isSubmitting}>
          {t.remove.submit}
        </FormButton>
      </div>
    </form>
  );
}

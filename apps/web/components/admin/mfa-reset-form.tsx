"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { resetMfa } from "@/lib/actions/admin-staff";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { mfaResetMessages } from "@/lib/i18n/messages/admin/mfa-reset";
import { useLang } from "@/lib/i18n/use-lang";
import { mfaResetFormSchema, type MfaResetForm as MfaResetValues } from "@/lib/validation/admin";

const ids = { userId: "mfa-user", identityChecked: "mfa-identity", reason: "mfa-reason" } as const;

export function MfaResetForm({ userId }: { userId: string }) {
  const lang = useLang();
  const t = mfaResetMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<MfaResetValues>({
    resolver: zodResolver(mfaResetFormSchema(lang)),
    defaultValues: { userId, identityChecked: false, reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });

  function onSubmit(values: MfaResetValues) {
    return submit(
      () => resetMfa(values),
      (result) => {
        if (!result.done) return;
        reset({ userId: "", identityChecked: false, reason: "" });
        toast({ title: t.done });
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField control={control} name="userId" id={ids.userId} label={t.userId} autoComplete="off" />
      <CheckboxField control={control} name="identityChecked" id={ids.identityChecked}>
        {t.identityChecked}
      </CheckboxField>
      <TextareaField control={control} name="reason" id={ids.reason} label={common.reason} description={common.reasonAuditHint} />
      <div>
        <FormButton type="submit" busy={formState.isSubmitting} className="w-full sm:w-auto">
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}

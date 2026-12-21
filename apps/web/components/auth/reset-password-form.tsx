"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { resetPassword } from "@/lib/actions/recovery";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { useLang } from "@/lib/i18n/use-lang";
import { resetPasswordFormSchema, type ResetPasswordFormInput } from "@/lib/validation/login";

const ids = { password: "reset-password", code: "reset-code" };

export function ResetPasswordForm({ tokenHash }: { tokenHash: string }) {
  const lang = useLang();
  const t = accountMessages(lang).reset;
  const form = useForm<ResetPasswordFormInput>({
    resolver: zodResolver(resetPasswordFormSchema(lang)),
    defaultValues: { password: "", code: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const [needsCode, setNeedsCode] = useState(false);
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: t.failure,
  });

  useEffect(() => {
    if (needsCode) form.setFocus("code");
  }, [needsCode, form]);

  function onSubmit(values: ResetPasswordFormInput) {
    return submit(
      () =>
        resetPassword({
          tokenHash,
          password: values.password,
          code: needsCode ? values.code : undefined,
        }),
      (result) => {
        if (result.needsCode) setNeedsCode(true);
      },
    );
  }

  return (
    <form method="post" noValidate className="grid gap-6" onSubmit={(event) => handleSubmit(onSubmit)(event)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <PasswordField
        control={control}
        name="password"
        id={ids.password}
        label={t.newPassword}
        autoComplete="new-password"
        checklist
      />
      {needsCode ? (
        <InputField
          control={control}
          name="code"
          id={ids.code}
          label={t.code}
          description={t.codeDescription}
          inputMode="numeric"
          autoComplete="one-time-code"
        />
      ) : null}
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.saving : t.submit}
      </FormButton>
    </form>
  );
}

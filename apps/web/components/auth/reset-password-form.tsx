"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { confirmPasskey, PASSKEY_NOT_CONFIRMED } from "@/components/mfa/passkey";
import { resetPassword } from "@/lib/actions/recovery";
import { resetPasswordFormSchema, type ResetPasswordFormInput } from "@/lib/validation/login";

const ids = { password: "reset-password", code: "reset-code" };

export function ResetPasswordForm({ tokenHash }: { tokenHash: string }) {
  const form = useForm<ResetPasswordFormInput>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: { password: "", code: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const [needsCode, setNeedsCode] = useState(false);
  const [passkeyId, setPasskeyId] = useState<string>();
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: "Could not change the password",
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
        if (result.passkeyId) setPasskeyId(result.passkeyId);
      },
    );
  }

  function onPasskey(values: ResetPasswordFormInput, factorId: string) {
    return submit(async () => {
      if (!(await confirmPasskey(factorId))) return { message: PASSKEY_NOT_CONFIRMED };
      return resetPassword({ tokenHash, password: values.password });
    });
  }

  return (
    <form method="post" noValidate className="grid gap-6" onSubmit={(event) => handleSubmit(onSubmit)(event)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <PasswordField
        control={control}
        name="password"
        id={ids.password}
        label="New password"
        autoComplete="new-password"
        checklist
      />
      {needsCode ? (
        <InputField
          control={control}
          name="code"
          id={ids.code}
          label="Authenticator code"
          description="Your account uses two-step verification. Enter the 6-digit code from your authenticator app."
          inputMode="numeric"
          autoComplete="one-time-code"
        />
      ) : null}
      {passkeyId && !needsCode ? (
        <p className="text-body text-muted-foreground">
          Your account uses two-step verification. Confirm the new password with your passkey.
        </p>
      ) : (
        <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? "Saving..." : "Change password"}
        </FormButton>
      )}
      {passkeyId ? (
        <FormButton
          fullWidth
          type="button"
          variant={needsCode ? "secondary" : "primary"}
          busy={formState.isSubmitting}
          onClick={(event) => handleSubmit((values) => onPasskey(values, passkeyId))(event)}
        >
          {formState.isSubmitting
            ? "Waiting for your passkey..."
            : needsCode
              ? "Use your passkey instead"
              : "Confirm with your passkey"}
        </FormButton>
      ) : null}
    </form>
  );
}

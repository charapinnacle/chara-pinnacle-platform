"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { resendConfirmation } from "@/lib/actions/auth";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { useLang } from "@/lib/i18n/use-lang";
import { resendSchema } from "@/lib/validation/sign-up";

type ResendInput = { email: string };

export function ResendForm() {
  const lang = useLang();
  const t = accountMessages(lang).verify;
  const { control, handleSubmit, setError, formState } = useForm<ResendInput>({
    resolver: zodResolver(resendSchema(lang)),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ResendInput) {
    try {
      const result = await resendConfirmation(values);
      if (result.errors?.email) {
        setError("email", { message: result.errors.email });
      } else if (result.message) {
        setError("root.server", { message: result.message });
      }
    } catch {
      toastNetworkError(t.couldNotSend);
    }
  }

  return (
    <form method="post" noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      {formState.isSubmitSuccessful ? (
        <Notice tone="info" role="status">
          {t.resent}
        </Notice>
      ) : null}
      {formState.errors.root?.server ? (
        <Notice tone="error" role="alert">
          {formState.errors.root.server.message}
        </Notice>
      ) : null}
      <InputField
        control={control}
        name="email"
        label={t.email}
        type="email"
        autoComplete="email"
      />
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.sending : t.sendNew}
      </FormButton>
    </form>
  );
}

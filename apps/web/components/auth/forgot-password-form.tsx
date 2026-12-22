"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { requestPasswordReset } from "@/lib/actions/recovery";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { useLang } from "@/lib/i18n/use-lang";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validation/login";

const ids = { email: "forgot-email" };

export function ForgotPasswordForm({ defaultEmail }: { defaultEmail?: string }) {
  const lang = useLang();
  const t = accountMessages(lang).forgot;
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema(lang)),
    defaultValues: { email: defaultEmail ?? "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });

  return (
    <form
      method="post"
      noValidate
      className="grid gap-6"
      onSubmit={(event) => handleSubmit((values) => submit(() => requestPasswordReset(values)))(event)}
    >
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField
        control={control}
        name="email"
        id={ids.email}
        label={t.email}
        type="email"
        autoComplete="username"
      />
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.sending : t.submit}
      </FormButton>
    </form>
  );
}

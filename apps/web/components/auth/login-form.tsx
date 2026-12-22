"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { signIn } from "@/lib/actions/login";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { useLang } from "@/lib/i18n/use-lang";
import { loginSchema, type LoginFormInput } from "@/lib/validation/login";

const ids = { email: "login-email", password: "login-password" };

export function LoginForm({ next }: { next?: string }) {
  const lang = useLang();
  const t = accountMessages(lang).logIn;
  const form = useForm<LoginFormInput>({
    resolver: zodResolver(loginSchema(lang)),
    defaultValues: { email: "", password: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, setError } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: t.failure,
    clearOnFailure: "password",
  });

  function onSubmit(values: LoginFormInput) {
    return submit(
      () => signIn({ ...values, next }),
      (result) => {
        if (result.unconfirmed && result.message) {
          setError("root.server", { type: "unconfirmed", message: result.message });
        }
      },
    );
  }

  return (
    <form method="post" noValidate className="grid gap-6" onSubmit={(event) => handleSubmit(onSubmit)(event)}>
      <FormErrorSummary
        form={form}
        summaryRef={summaryRef}
        ids={ids}
        action={
          formState.errors.root?.server?.type === "unconfirmed" ? (
            <TextLink standalone="flush" href={`/${lang}/verify-email`}>
              {t.newConfirmationLink}
            </TextLink>
          ) : null
        }
      />
      <InputField
        control={control}
        name="email"
        id={ids.email}
        label={t.email}
        type="email"
        autoComplete="username"
      />
      <PasswordField
        control={control}
        name="password"
        id={ids.password}
        label={t.password}
        autoComplete="current-password"
      />
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.submitting : t.submit}
      </FormButton>
      <TextLink standalone="flush" href={`/${lang}/forgot-password`}>
        {t.forgot}
      </TextLink>
    </form>
  );
}

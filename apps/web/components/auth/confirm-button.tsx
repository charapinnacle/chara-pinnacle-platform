"use client";

import { useFormStatus } from "react-dom";
import { FormButton } from "@/components/forms/form-button";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { useLang } from "@/lib/i18n/use-lang";

export function ConfirmButton() {
  const { pending } = useFormStatus();
  const t = accountMessages(useLang()).confirm;
  return (
    <FormButton fullWidth type="submit" busy={pending}>
      {pending ? t.confirming : t.submit}
    </FormButton>
  );
}

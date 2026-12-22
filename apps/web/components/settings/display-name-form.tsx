"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveDisplayName } from "@/lib/actions/account";
import { settingsFormMessages } from "@/lib/i18n/messages/worker/settings-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { displayNameSchema, type DisplayNameInput } from "@/lib/validation/account";

// The name a company user shows as in the account menu and to their team.
export function DisplayNameForm({ name }: { name: string }) {
  const lang = useLang();
  const t = settingsFormMessages(lang).displayName;
  const form = useForm<DisplayNameInput>({ resolver: zodResolver(displayNameSchema(lang)), defaultValues: { name }, shouldFocusError: false });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.notSaved });

  function onSubmit(values: DisplayNameInput) {
    return submit(
      () => saveDisplayName(values),
      (result) => {
        if (result.message) toastError(t.notSaved, result.message);
        else if (!result.errors) toast({ title: t.saved });
      },
    );
  }

  return (
    <form noValidate className="flex flex-wrap items-end gap-3" onSubmit={handleSubmit(onSubmit)}>
      <div className="min-w-0 flex-1 basis-60">
        <InputField control={control} name="name" id="account-display-name" label={t.label} autoComplete="name" />
      </div>
      <FormButton type="submit" variant="secondary" busy={formState.isSubmitting} className="w-auto">
        {formState.isSubmitting ? t.saving : t.save}
      </FormButton>
    </form>
  );
}

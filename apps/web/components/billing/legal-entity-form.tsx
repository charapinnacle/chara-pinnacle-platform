"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveLegalEntityIdentifier } from "@/lib/actions/billing";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { legalEntityFormSchema, type LegalEntityFormInput } from "@/lib/validation/billing";
import { identifierKindOptionsIn } from "@/lib/validation/organization";

const ids = { identifier: "legal-entity-identifier", identifierKind: "legal-entity-identifier-kind" } as const;

// The owner records or corrects the identifier that decides the free trial, until a payment has been started.
export function LegalEntityForm({ slug, defaults }: { slug: string; defaults: LegalEntityFormInput }) {
  const lang = useLang();
  const messages = billingFormsMessages(lang);
  const t = messages.legalEntity;
  const form = useForm<LegalEntityFormInput>({
    resolver: zodResolver(legalEntityFormSchema(lang)),
    defaultValues: defaults,
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.couldNotSave });

  function onSubmit(values: LegalEntityFormInput) {
    return submit(
      () => saveLegalEntityIdentifier(slug, values),
      (result) => {
        if (result.message) toastError(t.couldNotSave, result.message);
        else if (!result.errors) toast({ title: t.saved });
      },
    );
  }

  return (
    <form noValidate className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField
        control={control}
        name="identifier"
        id={ids.identifier}
        label={t.identifier}
        description={messages.oneTrialRule}
        autoComplete="off"
      />
      <SelectField
        control={control}
        name="identifierKind"
        id={ids.identifierKind}
        label={t.kind}
        placeholder={t.chooseKind}
        options={identifierKindOptionsIn(lang)}
      />
      <FormButton type="submit" variant="secondary" busy={formState.isSubmitting} className="w-full sm:w-auto">
        {formState.isSubmitting ? t.saving : t.save}
      </FormButton>
    </form>
  );
}

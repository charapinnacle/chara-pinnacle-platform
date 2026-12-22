"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveIndustry } from "@/lib/actions/admin-industries";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";
import { useLang } from "@/lib/i18n/use-lang";
import { industryFormSchema, type AdminIndustry, type IndustryFormValues } from "@/lib/validation/industries";

// Adds an industry, or renames one and changes its search words.
export function IndustryDialog({ industry }: { industry?: AdminIndustry }) {
  const [open, setOpen] = useState(false);
  const t = referenceDataMessages(useLang());
  return (
    <>
      <FormButton type="button" variant={industry ? "secondary" : "primary"} className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {industry ? (
          <>
            {t.edit}
            <span className="sr-only"> {industry.name}</span>
          </>
        ) : (
          t.industries.add
        )}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={industry ? t.editTitle(industry.name) : t.industries.addTitle}>
        {open ? <IndustryForm industry={industry} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function IndustryForm({ industry, onClose }: { industry?: AdminIndustry; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = referenceDataMessages(lang);
  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industryFormSchema(lang)),
    defaultValues: { name: industry?.name ?? "", searchWords: industry?.synonyms.join(", ") ?? "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.industries.failure });
  const prefix = `industry-${industry?.code ?? "new"}`;
  const ids = { name: `${prefix}-name`, searchWords: `${prefix}-words` };

  function onSubmit(values: IndustryFormValues) {
    return submit(
      () => saveIndustry({ code: industry?.code ?? "", ...values }),
      (result) => {
        if (result.message) toastError(t.industries.failure, result.message);
        if (!result.done) return;
        onClose();
        toast({ title: t.saved(values.name.trim()) });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} ids={ids} />
      <InputField control={control} name="name" id={ids.name} label={t.name} description={t.industries.nameHint} autoComplete="off" />
      <TextareaField
        control={control}
        name="searchWords"
        id={ids.searchWords}
        label={t.searchWords}
        description={t.industries.wordsHint}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.industries.save}
        </FormButton>
      </div>
    </form>
  );
}

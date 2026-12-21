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
import { saveOccupation } from "@/lib/actions/admin-occupations";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";
import { useLang } from "@/lib/i18n/use-lang";
import type { OccupationItem } from "@/lib/dal/reference";
import { industryFormSchema, type IndustryFormValues } from "@/lib/validation/industries";

// Renames an occupation and changes its search words.
export function OccupationDialog({ occupation }: { occupation: OccupationItem }) {
  const [open, setOpen] = useState(false);
  const t = referenceDataMessages(useLang());
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {t.edit}
        <span className="sr-only"> {occupation.label}</span>
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.editTitle(occupation.label)}>
        {open ? <OccupationForm occupation={occupation} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function OccupationForm({ occupation, onClose }: { occupation: OccupationItem; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = referenceDataMessages(lang);
  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industryFormSchema(lang)),
    defaultValues: { name: occupation.label, searchWords: occupation.synonyms.join(", ") },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.occupations.failure });
  const ids = { name: `occupation-${occupation.code}-name`, searchWords: `occupation-${occupation.code}-words` };

  function onSubmit(values: IndustryFormValues) {
    return submit(
      () => saveOccupation({ code: occupation.code, ...values }),
      (result) => {
        if (result.message) toastError(t.occupations.failure, result.message);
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
      <InputField control={control} name="name" id={ids.name} label={t.name} description={t.occupations.nameHint} autoComplete="off" />
      <TextareaField
        control={control}
        name="searchWords"
        id={ids.searchWords}
        label={t.searchWords}
        description={t.occupations.wordsHint}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.occupations.save}
        </FormButton>
      </div>
    </form>
  );
}

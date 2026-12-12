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
import type { OccupationItem } from "@/lib/dal/reference";
import { industryFormSchema, type IndustryFormValues } from "@/lib/validation/industries";

const FAILURE = "The occupation was not saved";

// Renames an occupation and changes its search words.
export function OccupationDialog({ occupation }: { occupation: OccupationItem }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        Edit<span className="sr-only"> {occupation.label}</span>
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={`Edit ${occupation.label}`}>
        {open ? <OccupationForm occupation={occupation} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function OccupationForm({ occupation, onClose }: { occupation: OccupationItem; onClose: () => void }) {
  const router = useRouter();
  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industryFormSchema),
    defaultValues: { name: occupation.label, searchWords: occupation.synonyms.join(", ") },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: FAILURE });
  const ids = { name: `occupation-${occupation.code}-name`, searchWords: `occupation-${occupation.code}-words` };

  function onSubmit(values: IndustryFormValues) {
    return submit(
      () => saveOccupation({ code: occupation.code, ...values }),
      (result) => {
        if (result.message) toastError(FAILURE, result.message);
        if (!result.done) return;
        onClose();
        toast({ title: `${values.name.trim()} is saved` });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} ids={ids} />
      <InputField control={control} name="name" id={ids.name} label="Name" description="As every occupation list shows it." autoComplete="off" />
      <TextareaField
        control={control}
        name="searchWords"
        id={ids.searchWords}
        label="Search words"
        description="Separated by commas, for example DevOps, backend, full stack. Typing one of them finds this occupation."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          Cancel
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          Save occupation
        </FormButton>
      </div>
    </form>
  );
}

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
import { industryFormSchema, type AdminIndustry, type IndustryFormValues } from "@/lib/validation/industries";

const FAILURE = "The industry was not saved";

// Adds an industry, or renames one and changes its search words.
export function IndustryDialog({ industry }: { industry?: AdminIndustry }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <FormButton type="button" variant={industry ? "secondary" : "primary"} className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {industry ? (
          <>
            Edit<span className="sr-only"> {industry.name}</span>
          </>
        ) : (
          "Add industry"
        )}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={industry ? `Edit ${industry.name}` : "Add an industry"}>
        {open ? <IndustryForm industry={industry} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function IndustryForm({ industry, onClose }: { industry?: AdminIndustry; onClose: () => void }) {
  const router = useRouter();
  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industryFormSchema),
    defaultValues: { name: industry?.name ?? "", searchWords: industry?.synonyms.join(", ") ?? "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: FAILURE });
  const prefix = `industry-${industry?.code ?? "new"}`;
  const ids = { name: `${prefix}-name`, searchWords: `${prefix}-words` };

  function onSubmit(values: IndustryFormValues) {
    return submit(
      () => saveIndustry({ code: industry?.code ?? "", ...values }),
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
      <InputField control={control} name="name" id={ids.name} label="Name" description="As every industry list shows it." autoComplete="off" />
      <TextareaField
        control={control}
        name="searchWords"
        id={ids.searchWords}
        label="Search words"
        description="Separated by commas, for example logistics, freight, warehouse. Typing one of them finds this industry."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          Cancel
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          Save industry
        </FormButton>
      </div>
    </form>
  );
}

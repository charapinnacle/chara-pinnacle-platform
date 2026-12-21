"use client";

import { useForm } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { openPortal } from "@/lib/actions/billing";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { useLang } from "@/lib/i18n/use-lang";

type PortalButtonProps = { slug: string; label?: string; variant?: "primary" | "secondary" };

// Card changes, plan changes, cancellation, tax details and invoices are all done on the provider's pages.
export function PortalButton({ slug, label, variant }: PortalButtonProps) {
  const t = billingFormsMessages(useLang());
  const form = useForm();
  const { submit } = useServerFormSubmit(form, { failureTitle: t.couldNotOpenBilling });

  function onSubmit() {
    return submit(
      () => openPortal(slug),
      (result) => {
        if (result.message) toastError(t.couldNotOpenBilling, result.message);
      },
    );
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FormButton type="submit" variant={variant} busy={form.formState.isSubmitting} className="w-full sm:w-auto">
        {form.formState.isSubmitting ? t.openingBilling : (label ?? t.manageBilling)}
      </FormButton>
    </form>
  );
}

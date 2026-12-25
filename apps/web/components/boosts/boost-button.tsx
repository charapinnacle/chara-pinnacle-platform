"use client";

import { useForm } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { startBoostCheckout } from "@/lib/actions/boosts";
import { insightsBoostButtonMessages } from "@/lib/i18n/messages/company/insights-boost-button";
import { useLang } from "@/lib/i18n/use-lang";

type BoostButtonProps = { slug: string; sku: string; days: number };

// The payment is made on the provider's page; the boost starts once the provider reports it.
export function BoostButton({ slug, sku, days }: BoostButtonProps) {
  const t = insightsBoostButtonMessages(useLang());
  const form = useForm();
  const { submit } = useServerFormSubmit(form, { failureTitle: t.couldNotStart });

  function onSubmit() {
    return submit(
      () => startBoostCheckout(slug, sku),
      (result) => {
        if (result.message) toastError(t.couldNotStart, result.message);
      },
    );
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FormButton type="submit" busy={form.formState.isSubmitting} className="w-full sm:w-auto">
        {form.formState.isSubmitting ? t.opening : t.boostProfile}
        <span className="sr-only"> {t.forDays(days)}</span>
      </FormButton>
    </form>
  );
}

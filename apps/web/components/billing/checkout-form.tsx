"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { ConsentList } from "@/components/forms/consent-list";
import { ConsentSection } from "@/components/forms/consent-section";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { startCheckout } from "@/lib/actions/billing";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { checkoutFormSchema, type CheckoutFormInput } from "@/lib/validation/billing";

type CheckoutFormProps = {
  slug: string;
  planCode: string;
  termsVersion: number;
  termsTitle: string;
  termsPublishedAt: string;
  disclosedTrialDays: number;
  countries: readonly { value: string; label: string }[];
  defaults: Pick<CheckoutFormInput, "billingCountry" | "vatId" | "registrationNumber">;
};

const ids = {
  billingCountry: "checkout-billing-country",
  vatId: "checkout-vat-id",
  registrationNumber: "checkout-registration-number",
  termsAccepted: "checkout-terms",
} as const satisfies Record<keyof CheckoutFormInput, string>;

export function CheckoutForm({
  slug,
  planCode,
  termsVersion,
  termsTitle,
  termsPublishedAt,
  disclosedTrialDays,
  countries,
  defaults,
}: CheckoutFormProps) {
  const lang = useLang();
  const messages = billingFormsMessages(lang);
  const t = messages.checkout;
  const form = useForm<CheckoutFormInput>({
    resolver: zodResolver(checkoutFormSchema(lang)),
    defaultValues: { ...defaults, termsAccepted: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, setValue } = form;
  const accepted = useWatch({ control, name: "termsAccepted" });
  // New disclosures need a new acceptance: the page shows corrected terms after a trial that changed.
  useEffect(() => {
    setValue("termsAccepted", false);
  }, [disclosedTrialDays, setValue]);
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.couldNotStart });

  function onSubmit(values: CheckoutFormInput) {
    return submit(
      () => startCheckout({ ...values, slug, planCode, termsVersion, disclosedTrialDays }),
      (result) => {
        if (result.message) toastError(t.couldNotStart, result.message);
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <SelectField
        control={control}
        name="billingCountry"
        id={ids.billingCountry}
        label={t.billingCountry}
        placeholder={t.chooseCountry}
        options={countries}
      />
      <InputField
        control={control}
        name="vatId"
        id={ids.vatId}
        label={t.vatId}
        description={t.vatIdHint}
        autoComplete="off"
      />
      <InputField
        control={control}
        name="registrationNumber"
        id={ids.registrationNumber}
        label={t.registrationNumber}
        description={messages.oneTrialRule}
        autoComplete="off"
      />
      <ConsentList>
        <ConsentSection
          control={control}
          name="termsAccepted"
          id={ids.termsAccepted}
          document={{
            slug: "subscription-and-billing-terms",
            title: termsTitle,
            version: termsVersion,
            publishedAt: termsPublishedAt,
          }}
        />
      </ConsentList>
      <FormButton type="submit" busy={formState.isSubmitting} disabled={!accepted}>
        {formState.isSubmitting ? t.continuing : t.continue}
      </FormButton>
    </form>
  );
}

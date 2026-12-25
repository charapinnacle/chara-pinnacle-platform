"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { StepActions } from "@/components/onboarding/step-actions";
import { submitForReview } from "@/lib/actions/partner-review";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { stepControlMessages } from "@/lib/i18n/messages/onboarding/step-controls";
import { useLang } from "@/lib/i18n/use-lang";
import { resubmitSchema, type ResubmitInput } from "@/lib/validation/partner-review";

const ids = { checked: "resubmit-checked" } as const;

type SubmitForReviewProps = {
  slug: string;
  // After a request for information: the partner confirms the change first (FR-J4 AC7).
  again?: boolean;
  // The step before Ready.
  backHref?: string;
};

// The button of the Ready step (FR-J1 AC10). The button stays disabled while the request runs, so a double click submits
// once (the database serialises submissions as well); a refusal is said in the error summary and in a toast.
export function SubmitForReview({ slug, again = false, backHref }: SubmitForReviewProps) {
  const lang = useLang();
  const t = stepControlMessages(lang).submit;
  const form = useForm<ResubmitInput>({
    resolver: zodResolver(resubmitSchema(again, lang)),
    defaultValues: { checked: false },
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failureTitle });

  function onSubmit() {
    return submit(
      () => submitForReview(slug, form.getValues()),
      (result) => {
        if (result.message) toastError(t.failureTitle, result.message);
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} ids={ids} summaryRef={summaryRef} />
      {again ? (
        <CheckboxField control={control} name="checked" id={ids.checked}>
          {partnerReviewMessages(lang).resubmitLabel}
        </CheckboxField>
      ) : null}
      <StepActions backHref={backHref}>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.submitting : again ? t.submitAgain : t.submit}
        </FormButton>
      </StepActions>
    </form>
  );
}

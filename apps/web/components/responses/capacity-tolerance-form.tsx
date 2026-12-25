"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { setCapacityTolerance } from "@/lib/actions/responses";
import { responseDecisionMessages } from "@/lib/i18n/messages/network/response-decisions";
import { useLang } from "@/lib/i18n/use-lang";
import { toleranceFormSchema, type ToleranceFormInput } from "@/lib/validation/response";

const PERCENT_ID = "capacity-tolerance";

type CapacityToleranceFormProps = { slug: string; requirementId: string; percent: number; workersNeeded: number };

// How many per cent above the workers needed partners may offer (FR-O2 AC4, data: set by the employer, 0 to 100, 0 by
// default), for an owner or admin while the requirement is not closed or filled. Responses already sent keep their
// capacity.
export function CapacityToleranceForm({ slug, requirementId, percent, workersNeeded }: CapacityToleranceFormProps) {
  const t = responseDecisionMessages(useLang());
  const form = useForm<ToleranceFormInput>({ resolver: zodResolver(toleranceFormSchema), defaultValues: { percent: String(percent) } });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.toleranceNotSaved });
  const maximum = Math.floor((workersNeeded * (100 + percent)) / 100);

  function onSubmit(values: ToleranceFormInput) {
    return submit(
      () => setCapacityTolerance(slug, requirementId, values),
      (result) => {
        if (result.changed !== undefined) toast({ title: result.changed ? t.toleranceSaved : t.nothingChanged });
      },
    );
  }

  return (
    <section aria-labelledby="capacity-tolerance-heading" className="grid gap-3">
      <h2 id="capacity-tolerance-heading" className="text-h2">
        {t.toleranceHeading}
      </h2>
      <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">{t.toleranceText(maximum)}</p>
      <form noValidate className="grid max-w-sm gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ percent: PERCENT_ID }} />
        <InputField
          control={control}
          name="percent"
          id={PERCENT_ID}
          label={t.toleranceLabel}
          inputMode="numeric"
          description={t.toleranceDescription}
        />
        <FormButton type="submit" variant="secondary" className="w-auto" busy={formState.isSubmitting}>
          {t.saveTolerance}
        </FormButton>
      </form>
    </section>
  );
}

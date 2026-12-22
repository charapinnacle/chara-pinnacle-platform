"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FocusOnMount } from "@/components/admin/focus-on-mount";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { changePlanPrice } from "@/lib/actions/plan-editor";
import { formatPrice } from "@/lib/billing/presentation";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { amountMinor, priceFormSchema, type EditorPlan, type PriceForm } from "@/lib/validation/plan-editor";

const CONFIRM_ID = "plan-price-confirm";

// The price change of one paid plan (FR-R2 AC8, AC9): the new monthly amount and the reason, then a confirmation that
// names both amounts and says that existing subscribers keep their price. Nothing is sent before the confirmation; a
// failed change keeps the values entered.
export function PlanPriceDialog({ plan }: { plan: EditorPlan }) {
  const [open, setOpen] = useState(false);
  const t = planMessages(useLang());

  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto whitespace-nowrap" onClick={() => setOpen(true)}>
        {rich(t.changePriceOf(plan.name, plan.code), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.changePriceTitle(plan.name)}>
        <PlanPriceForm plan={plan} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function PlanPriceForm({ plan, onClose }: { plan: EditorPlan; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = planMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<PriceForm>({
    resolver: zodResolver(priceFormSchema(plan.priceMinor, lang)),
    defaultValues: { amount: "", reason: "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit, getValues } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.priceFailure });
  const [pending, setPending] = useState<number | null>(null);
  const ids = { amount: `plan-${plan.code}-amount`, reason: `plan-${plan.code}-price-reason` };
  const current = formatPrice(plan.priceMinor, plan.currency, lang);

  function onConfirm(priceMinor: number) {
    return submit(
      () => changePlanPrice({ code: plan.code, priceMinor, reason: getValues("reason") }),
      (result) => {
        if (result.done) {
          onClose();
          toast({ title: t.priceChanged(plan.name), description: t.priceForNew(formatPrice(priceMinor, plan.currency, lang)) });
          router.refresh();
          return;
        }
        setPending(null);
        if (result.message) toastError(t.priceFailure, result.message);
      },
    );
  }

  if (pending !== null) {
    return (
      <div className="grid gap-4">
        <FocusOnMount targetId={CONFIRM_ID} />
        <p id={CONFIRM_ID} tabIndex={-1} className="text-body font-medium focus:outline-none">
          {t.confirmPrice(plan.name)}
        </p>
        <p className="text-body">{t.priceLine(current, formatPrice(pending, plan.currency, lang))}</p>
        <p className="text-small text-muted-foreground">{t.priceNotice}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" onClick={() => setPending(null)}>
            {t.back}
          </FormButton>
          <FormButton type="button" busy={formState.isSubmitting} onClick={() => void handleSubmit(() => onConfirm(pending))()}>
            {t.changePrice}
          </FormButton>
        </div>
      </div>
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit((values) => setPending(amountMinor(values.amount)))}>
      <p className="text-small text-muted-foreground">{t.currentPrice(current)}</p>
      <FormErrorSummary form={form} ids={ids} />
      <InputField
        control={control}
        name="amount"
        id={ids.amount}
        label={t.newPrice(plan.currency)}
        description={t.amountHint}
        inputMode="decimal"
        autoComplete="off"
        maxLength={9}
      />
      <TextareaField
        control={control}
        name="reason"
        id={ids.reason}
        label={common.reasonForChange}
        description={t.reasonPriceHint}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit">{t.reviewChange}</FormButton>
      </div>
    </form>
  );
}

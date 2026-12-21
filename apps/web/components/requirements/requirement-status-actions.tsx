"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Ban, CircleCheck, Lock, Store } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { useActionCall } from "@/components/feedback/use-action-call";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { Notice } from "@/components/forms/notice";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { changeRequirementStatus, extendRequirement, publishRequirement, type RequirementStatusResult } from "@/lib/actions/requirements";
import type { UsagePrompt } from "@/lib/billing/limits";
import { formatDate } from "@/lib/i18n/format";
import { requirementStatusTexts } from "@/lib/i18n/messages/network/requirement-status";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { extendLabel, requirementActions, requirementClosesOn, type RequirementAction } from "@/lib/requirements/lifecycle";
import { multiCountryText } from "@/lib/requirements/limits";
import { closeFormSchema, publishFormSchema, type CloseFormInput, type PublishFormInput } from "@/lib/validation/requirement-status";
import type { RequirementTarget } from "@/lib/validation/requirement-status-input";
import type { Database } from "@chara-pinnacle/db-types";

type RequirementStatusActionsProps = {
  organizationId: string;
  slug: string;
  billingHref: string;
  target: RequirementTarget;
  status: Database["public"]["Enums"]["requirement_status"];
  startDate: string;
  today: string;
  openDays: number;
  extensionDays: number;
};

type Dialog = "publish" | "close" | "fill";

// What the plan refused for the last publish or reopen (FR-M4 AC9): the open-requirements limit with its usage, or
// several destinations with the plan that has them. Local state, since it belongs to that attempt.
type PlanRefusal = { kind: "limit"; prompt: UsagePrompt } | { kind: "feature"; planName: string | null };

function planRefusalOf(result: RequirementStatusResult): PlanRefusal | null {
  if (result.limitReached) return { kind: "limit", prompt: result.limitReached };
  if (result.multiCountry) return { kind: "feature", planName: result.multiCountry.planName };
  return null;
}

// The status actions of FR-M2 AC12 for an owner or admin. Pause, Reopen and Extend run at once; Publish asks for the
// channel, Close for the reason and Mark as filled for a confirmation, each in a dialog. Every action names the version
// the page was drawn with, and revalidates the page, so the buttons follow the new status.
export function RequirementStatusActions({
  organizationId,
  slug,
  billingHref,
  target,
  status,
  startDate,
  today,
  openDays,
  extensionDays,
}: RequirementStatusActionsProps) {
  const lang = useLang();
  const t = requirementStatusTexts(lang);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [refusal, setRefusal] = useState<PlanRefusal | null>(null);
  const [running, setRunning] = useState<RequirementAction | null>(null);
  const call = useActionCall(t.failure);
  const actions = requirementActions[status];

  function run(action: RequirementAction, request: () => ReturnType<typeof extendRequirement>, done: string) {
    setRunning(action);
    setRefusal(null);
    call.run(async () => {
      const result = await request();
      const planRefusal = planRefusalOf(result);
      if (!planRefusal) return result;
      setRefusal(planRefusal);
      return { silent: true };
    }, done);
  }

  const buttons: Record<RequirementAction, { label: string; onClick: () => void; variant: "primary" | "secondary" | "destructive" }> = {
    publish: {
      label: t.buttons.publish,
      variant: "primary",
      onClick: () => {
        setRefusal(null);
        setDialog("publish");
      },
    },
    reopen: {
      label: t.buttons.reopen,
      variant: "primary",
      onClick: () => run("reopen", () => changeRequirementStatus(slug, target, { to: "open" }), t.done.reopened),
    },
    pause: {
      label: t.buttons.pause,
      variant: "secondary",
      onClick: () => run("pause", () => changeRequirementStatus(slug, target, { to: "paused" }), t.done.paused),
    },
    extend: {
      label: extendLabel(extensionDays, lang),
      variant: "secondary",
      onClick: () => run("extend", () => extendRequirement(slug, target), t.done.extended),
    },
    close: { label: t.buttons.close, variant: "secondary", onClick: () => setDialog("close") },
    fill: { label: t.buttons.fill, variant: "secondary", onClick: () => setDialog("fill") },
  };

  if (actions.length === 0) return null;
  const closeDialog = () => setDialog(null);
  return (
    <section aria-labelledby="requirement-actions-heading" className="grid gap-3">
      <h2 id="requirement-actions-heading" className="text-h2">
        {t.heading}
      </h2>
      <div className="flex flex-wrap gap-3">
        {actions.map((action) => (
          <FormButton
            key={action}
            type="button"
            variant={buttons[action].variant}
            className="w-auto"
            busy={call.pending && running === action}
            disabled={call.pending}
            onClick={buttons[action].onClick}
          >
            {buttons[action].label}
          </FormButton>
        ))}
      </div>
      {refusal?.kind === "limit" ? (
        <Notice tone="warning" role="alert">
          <UpgradePrompt organizationId={organizationId} organizationType="employer" prompt={refusal.prompt} billingHref={billingHref} canUpgrade />
          <p className="mt-1">{refusal.prompt.limit > 0 ? t.notOpenedMakeRoom : t.notOpened}</p>
        </Notice>
      ) : null}
      {refusal?.kind === "feature" ? (
        <Notice tone="warning" role="alert">
          <p className="font-medium">{multiCountryText(refusal.planName, lang)}</p>
          <p>{rich(t.notOpenedFeature, { link: (chunk) => <TextLink href={billingHref}>{chunk}</TextLink> })}</p>
        </Notice>
      ) : null}
      <ModalDialog open={dialog === "publish"} onClose={closeDialog} title={t.publishTitle}>
        <PublishForm
          slug={slug}
          target={target}
          closesOn={requirementClosesOn(today, startDate, openDays)}
          extensionDays={extensionDays}
          onClose={closeDialog}
          onRefused={(planRefusal) => {
            closeDialog();
            setRefusal(planRefusal);
          }}
        />
      </ModalDialog>
      <ModalDialog open={dialog === "close"} onClose={closeDialog} title={t.closeTitle}>
        <CloseForm slug={slug} target={target} onClose={closeDialog} />
      </ModalDialog>
      <ModalDialog open={dialog === "fill"} onClose={closeDialog} title={t.fillTitle}>
        <p className="text-body leading-relaxed">{t.fillBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={closeDialog}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={call.pending && running === "fill"}
            onClick={() => {
              setRunning("fill");
              call.run(() => changeRequirementStatus(slug, target, { to: "filled" }), t.done.filled, closeDialog);
            }}
          >
            {t.buttons.fill}
          </FormButton>
        </div>
      </ModalDialog>
    </section>
  );
}

type FormProps = { slug: string; target: RequirementTarget; onClose: () => void };

const VISIBILITY_ID = "requirement-visibility";

type PublishFormProps = FormProps & { closesOn: string; extensionDays: number; onRefused: (refusal: PlanRefusal) => void };

function PublishForm({ slug, target, closesOn, extensionDays, onClose, onRefused }: PublishFormProps) {
  const lang = useLang();
  const t = requirementStatusTexts(lang);
  const visibilityOptions = [
    { value: "private", label: t.visibility.private, icon: Lock, description: t.visibilityDescriptions.private },
    {
      value: "job_order_marketplace",
      label: t.visibility.job_order_marketplace,
      icon: Store,
      description: t.visibilityDescriptions.job_order_marketplace,
    },
  ] as const;
  const form = useForm<PublishFormInput>({
    resolver: zodResolver(publishFormSchema(lang)),
    defaultValues: { visibility: undefined, showIdentity: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const visibility = useWatch({ control, name: "visibility" });
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.publishFailure });

  function onSubmit(values: PublishFormInput) {
    return submit(
      () => publishRequirement(slug, target, values),
      (result) => {
        const planRefusal = planRefusalOf(result);
        if (planRefusal) onRefused(planRefusal);
        if (!result.done) return;
        onClose();
        toast({ title: t.done.published });
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ visibility: VISIBILITY_ID }} />
      <RadioGroupField control={control} name="visibility" id={VISIBILITY_ID} legend={t.whoCanSeeIt} options={visibilityOptions} />
      {visibility === "job_order_marketplace" ? (
        <CheckboxField
          control={control}
          name="showIdentity"
          id="requirement-show-identity"
          meta={t.showIdentityMeta}
        >
          {t.showIdentity}
        </CheckboxField>
      ) : null}
      <p className="text-small leading-relaxed text-muted-foreground">
        {t.closesOn(formatDate(closesOn, lang), extensionDays)}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {t.cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.publishSubmit}
        </FormButton>
      </div>
    </form>
  );
}

const REASON_ID = "requirement-close-reason";

function CloseForm({ slug, target, onClose }: FormProps) {
  const lang = useLang();
  const t = requirementStatusTexts(lang);
  const reasonOptions = [
    { value: "filled", label: t.reasons.filled.label, icon: CircleCheck, description: t.reasons.filled.description },
    { value: "cancelled", label: t.reasons.cancelled.label, icon: Ban, description: t.reasons.cancelled.description },
  ] as const;
  const form = useForm<CloseFormInput>({
    resolver: zodResolver(closeFormSchema(lang)),
    defaultValues: { reason: undefined },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.closeFailure });

  function onSubmit(values: CloseFormInput) {
    return submit(
      () =>
        changeRequirementStatus(slug, target, values.reason === "filled" ? { to: "filled" } : { to: "closed", reason: "cancelled" }),
      (result) => {
        if (!result.done) return;
        onClose();
        toast({ title: values.reason === "filled" ? t.done.filled : t.done.closed });
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ reason: REASON_ID }} />
      <p className="text-body leading-relaxed">{t.closeBody}</p>
      <RadioGroupField control={control} name="reason" id={REASON_ID} legend={t.closeLegend} options={reasonOptions} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {t.cancel}
        </FormButton>
        <FormButton type="submit" variant="destructive" busy={formState.isSubmitting}>
          {t.closeSubmit}
        </FormButton>
      </div>
    </form>
  );
}

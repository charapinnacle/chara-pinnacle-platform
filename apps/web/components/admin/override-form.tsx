"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { setLimitOverride } from "@/lib/actions/plan-editor";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { useLang } from "@/lib/i18n/use-lang";
import { limitText, lowersPlanLimit, overrideFormSchema, type OverrideForm } from "@/lib/validation/plan-editor";

const ids = {
  organizationId: "override-organization",
  limitKey: "override-limit",
  value: "override-value",
  expiresOn: "override-expires",
  reason: "override-reason",
} as const;

type OverrideFormProps = {
  organizations: readonly { id: string; label: string; orgType: string; planLimits: Readonly<Record<string, number | null>> }[];
  limitKeys: Readonly<Record<string, readonly { key: string; label: string }[]>>;
};

const empty: OverrideForm = { organizationId: "", limitKey: "", value: "", expiresOn: "", reason: "" };

// An individual limit for an organisation on an Enterprise plan, until the start of a day after today (FR-R2 AC5). Saving
// it again for the same organisation and limit replaces the value and the expiry.
export function OverrideFormView({ organizations, limitKeys }: OverrideFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = planMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<OverrideForm>({ resolver: zodResolver(overrideFormSchema(lang)), defaultValues: empty, shouldFocusError: true });
  const { control, formState, handleSubmit, reset } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.overrideFailure });
  const organizationId = useWatch({ control, name: "organizationId" });
  const [limitKey, value] = useWatch({ control, name: ["limitKey", "value"] });
  const chosen = organizations.find((organization) => organization.id === organizationId);
  const orgType = chosen?.orgType;
  const planLimit = limitKey ? chosen?.planLimits[limitKey] : undefined;
  const keyOptions = (orgType ? (limitKeys[orgType] ?? []) : []).map(({ key, label }) => ({ value: key, label }));

  function onSubmit(values: OverrideForm) {
    return submit(
      () => setLimitOverride({ ...values, value: Number(values.value.trim()) }),
      (result) => {
        if (result.message) toastError(t.overrideFailure, result.message);
        if (!result.done) return;
        reset(empty);
        toast({ title: t.overrideSaved });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} ids={ids} />
      <SelectField
        control={control}
        name="organizationId"
        id={ids.organizationId}
        label={t.organisation}
        description={t.enterpriseOnly}
        placeholder={t.chooseOrganisation}
        options={organizations.map(({ id, label }) => ({ value: id, label }))}
      />
      <SelectField
        control={control}
        name="limitKey"
        id={ids.limitKey}
        label={t.limit}
        placeholder={orgType ? t.chooseLimit : t.chooseOrganisationFirst}
        options={keyOptions}
      />
      <InputField
        control={control}
        name="value"
        id={ids.value}
        label={t.value}
        description={planLimit === undefined ? t.valueHint : t.valueHintWithPlan(limitText(planLimit, lang))}
        inputMode="numeric"
        autoComplete="off"
        maxLength={7}
      />
      {lowersPlanLimit(planLimit, value) ? (
        <Notice tone="warning" role="status">
          {t.lowerThanPlan(limitText(planLimit ?? null, lang))}
        </Notice>
      ) : null}
      <InputField control={control} name="expiresOn" id={ids.expiresOn} label={t.expiresOn} description={t.expiresHint} type="date" />
      <TextareaField control={control} name="reason" id={ids.reason} label={common.reasonForChange} description={common.reasonHint} />
      <div>
        <FormButton type="submit" busy={formState.isSubmitting} className="w-full sm:w-auto">
          {t.saveOverride}
        </FormButton>
      </div>
    </form>
  );
}

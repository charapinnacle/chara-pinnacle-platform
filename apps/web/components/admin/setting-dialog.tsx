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
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveSetting } from "@/lib/actions/plan-editor";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { settingMessages } from "@/lib/i18n/messages/admin/settings";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { isReleaseSwitch, releaseWarning, ruleText, settingFormSchema, settingValueText, type SettingForm, type SettingRule } from "@/lib/validation/plan-editor";

// Changes one allow-listed setting with a reason (FR-R2 AC7). The new value is confirmed before it is saved; turning a
// release switch on says that the release goes live for everyone, and is not offered while a legal document of the
// release is not approved (the database refuses it then too).
export function SettingDialog({ rule }: { rule: SettingRule }) {
  const [open, setOpen] = useState(false);
  const t = settingMessages(useLang());
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto" onClick={() => setOpen(true)}>
        {rich(t.change(rule.label), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={rule.label}>
        <SettingForm rule={rule} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function SettingForm({ rule, onClose }: { rule: SettingRule; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = settingMessages(lang);
  const common = adminMessages(lang);
  const form = useForm<SettingForm>({
    resolver: zodResolver(settingFormSchema(rule, lang)),
    defaultValues: { value: rule.value, reason: "" },
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit, getValues, setError } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const [confirming, setConfirming] = useState<string | null>(null);
  const ids = { value: `setting-${rule.key}-value`, reason: `setting-${rule.key}-reason` };
  const confirmId = `setting-${rule.key}-confirm`;

  function onReview(values: SettingForm) {
    const next = values.value.trim();
    if (next === rule.value) {
      setError("root.server", { type: "server", message: t.nothingChanged });
      return;
    }
    setConfirming(next);
  }

  function onConfirm(next: string) {
    return submit(
      () => saveSetting({ key: rule.key, value: next, reason: getValues("reason") }),
      (result) => {
        if (result.done) {
          onClose();
          toast({ title: t.saved(rule.label), description: t.now(settingValueText(rule, next, lang)) });
          router.refresh();
          return;
        }
        setConfirming(null);
        if (result.message) toastError(t.failure, result.message);
      },
    );
  }

  if (confirming !== null) {
    const goesLive = isReleaseSwitch(rule) && confirming === "true";
    const gaps = releaseWarning(rule, confirming, lang);
    return (
      <div className="grid gap-4">
        <FocusOnMount targetId={confirmId} />
        <p id={confirmId} tabIndex={-1} className="text-body font-medium focus:outline-none">
          {t.changeLine(rule.label, settingValueText(rule, rule.value, lang), settingValueText(rule, confirming, lang))}
        </p>
        {goesLive && gaps.length > 0 ? (
          <Notice tone="error" role="alert">
            {t.blockedHeading}
            <ul className="mt-2 list-disc ps-5">
              {gaps.map((gap) => (
                <li key={gap}>{gap}</li>
              ))}
            </ul>
          </Notice>
        ) : goesLive ? (
          <Notice tone="warning" role="status">
            {t.goLiveWarning}
          </Notice>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" onClick={() => setConfirming(null)}>
            {t.back}
          </FormButton>
          {goesLive && gaps.length > 0 ? null : (
            <FormButton
              type="button"
              variant={goesLive ? "destructive" : "primary"}
              busy={formState.isSubmitting}
              onClick={() => void handleSubmit(() => onConfirm(confirming))()}
            >
              {goesLive ? t.switchOn : t.save}
            </FormButton>
          )}
        </div>
      </div>
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onReview)}>
      <p className="text-small text-muted-foreground wrap-break-word">
        {rich(t.settingKey(rule.key), { code: (chunk) => <span dir="ltr">{chunk}</span> })}
      </p>
      <FormErrorSummary form={form} ids={ids} />
      {rule.valueType === "boolean" ? (
        <SelectField
          control={control}
          name="value"
          id={ids.value}
          label={t.value}
          placeholder={t.chooseOnOff}
          options={[
            { value: "true", label: t.on },
            { value: "false", label: t.off },
          ]}
        />
      ) : (
        <InputField
          control={control}
          name="value"
          id={ids.value}
          label={t.value}
          description={ruleText(rule, lang)}
          type={rule.valueType === "email" ? "email" : "text"}
          inputMode={rule.valueType === "integer" ? "numeric" : undefined}
          autoComplete="off"
        />
      )}
      <TextareaField control={control} name="reason" id={ids.reason} label={common.reasonForChange} description={common.reasonHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit">{t.reviewChange}</FormButton>
      </div>
    </form>
  );
}

"use client";

import { workforceHiringRulesMessages } from "@/lib/i18n/messages/network/workforce-hiring-rules";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError } from "@/components/feedback/toast-store";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveDirectHiringRule } from "@/lib/actions/direct-hiring-rules";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { directHiringRulesMessages } from "@/lib/i18n/messages/admin/direct-hiring-rules";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import {
  emptyRuleForm,
  NOTICE_MAX,
  NOTICE_MIN,
  REFERENCE_MAX,
  ruleFormFrom,
  ruleFormSchemaIn,
  ruleValues,
  type DirectHiringRule,
  type RuleForm,
} from "@/lib/validation/direct-hiring-rules";

type Country = { code: string; name: string };

// Adds a rule, or edits one (FR-Q5 AC1, AC10). The source and destination of an existing rule are its key and stay as they
// are; a rule for another pair is added instead, so only the add dialog needs the countries. A rule for a pair that
// already has one changes that rule.
export function DirectHiringRuleDialog({ countries = [], rule }: { countries?: readonly Country[]; rule?: DirectHiringRule }) {
  const [open, setOpen] = useState(false);
  const t = directHiringRulesMessages(useLang());
  const pair = rule ? `${rule.sourceName}, ${rule.destinationName ?? t.allDestinations}` : "";
  const title = rule ? t.dialog.editTitle(pair) : t.dialog.addTitle;
  return (
    <>
      <FormButton type="button" variant={rule ? "secondary" : "primary"} className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {rule ? rich(t.dialog.edit(pair), { sr: (chunk) => <span className="sr-only">{chunk}</span> }) : t.dialog.add}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={title}>
        {open ? <RuleFormView countries={countries} rule={rule} onClose={() => setOpen(false)} /> : null}
      </ModalDialog>
    </>
  );
}

function RuleFormView({ countries, rule, onClose }: { countries: readonly Country[]; rule?: DirectHiringRule; onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = directHiringRulesMessages(lang);
  const failure = t.dialog.failure;
  const form = useForm<RuleForm>({
    resolver: zodResolver(ruleFormSchemaIn(lang)),
    defaultValues: rule ? ruleFormFrom(rule) : emptyRuleForm(),
    shouldFocusError: true,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: failure });
  const prefix = rule ? `rule-${rule.id}` : "rule-new";
  const ids = {
    sourceCountry: `${prefix}-source`,
    destinationCountry: `${prefix}-destination`,
    rule: `${prefix}-rule`,
    notice: `${prefix}-notice`,
    legalOpinionRef: `${prefix}-reference`,
    reason: `${prefix}-reason`,
  };
  const countryOptions = countries.map(({ code, name }) => ({ value: code, label: name }));
  const ruleOptions = ruleValues.map((value) => ({ value, label: t.rules[value] }));

  function onSubmit(values: RuleForm) {
    return submit(
      () => saveDirectHiringRule(values),
      (result) => {
        if (result.message && result.message !== workforceHiringRulesMessages(lang).unchanged) toastError(failure, result.message);
        if (!result.done) return;
        onClose();
        toast({ title: t.dialog.saved });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-small text-muted-foreground">{t.dialog.intro}</p>
      <FormErrorSummary form={form} ids={ids} />
      {rule ? (
        <dl className="grid gap-1 text-body">
          <div>
            <dt className="inline font-medium">{t.dialog.sourceCountry}: </dt>
            <dd className="inline">{rule.sourceName}</dd>
          </div>
          <div>
            <dt className="inline font-medium">{t.dialog.destination}: </dt>
            <dd className="inline">{rule.destinationName ?? t.allDestinations}</dd>
          </div>
        </dl>
      ) : (
        <>
          <ComboboxField
            control={control}
            name="sourceCountry"
            id={ids.sourceCountry}
            label={t.dialog.sourceCountry}
            description={t.dialog.sourceHint}
            placeholder={t.dialog.chooseCountry}
            options={countryOptions}
            emptyText={t.dialog.noCountry}
          />
          <ComboboxField
            control={control}
            name="destinationCountry"
            id={ids.destinationCountry}
            label={t.dialog.destinationCountry}
            description={t.dialog.destinationHint}
            placeholder={t.allDestinations}
            options={countryOptions}
            emptyText={t.dialog.noCountry}
          />
        </>
      )}
      <SelectField control={control} name="rule" id={ids.rule} label={t.dialog.rule} placeholder={t.dialog.chooseRule} options={ruleOptions} />
      <TextareaField
        control={control}
        name="notice"
        id={ids.notice}
        label={t.dialog.notice}
        description={t.dialog.noticeHint(NOTICE_MIN, NOTICE_MAX)}
      />
      <InputField
        control={control}
        name="legalOpinionRef"
        id={ids.legalOpinionRef}
        label={t.dialog.reference}
        description={t.dialog.referenceHint(REFERENCE_MAX)}
        autoComplete="off"
        maxLength={REFERENCE_MAX}
      />
      <TextareaField control={control} name="reason" id={ids.reason} label={adminMessages(lang).reasonForChange} description={adminMessages(lang).reasonHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.dialog.save}
        </FormButton>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { controlClassName } from "@/components/forms/control-class";
import { FormButton } from "@/components/forms/form-button";
import { FormField, InputField } from "@/components/forms/form-field";
import { ConfirmRemoveButton } from "@/components/passport/confirm-remove-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { Input } from "@/components/ui/input";
import { addEmployment, removeEmployment, updateEmployment } from "@/lib/actions/passport";
import type { Passport } from "@/lib/dal/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportHistoryMessages } from "@/lib/i18n/messages/worker/passport-history";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { cn } from "@/lib/utils";
import { employmentFormSchema } from "@/lib/validation/passport-extensions";

type Entry = Passport["employmentHistory"][number];

type EmploymentHistorySectionProps = { entries: Entry[]; countries: ReferenceItem[]; max: number };

export function EmploymentHistorySection({ entries, countries, max }: EmploymentHistorySectionProps) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).employment;
  const [editing, setEditing] = useState<Entry | "new" | null>(null);
  const close = () => setEditing(null);
  const nameOf = (code: string) => countries.find((country) => country.code === code)?.name ?? code;

  return (
    <div className="grid gap-5">
      {entries.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2" aria-label={t.list}>
          {entries.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-1.5">
              <span className="min-w-0 break-words">
                {entry.role}
                {entry.employerName ? `, ${entry.employerName}` : ""}{" "}
                <span className="text-muted-foreground">
                  {entry.toMonth
                    ? t.period(nameOf(entry.country), entry.fromMonth, entry.toMonth)
                    : t.current(nameOf(entry.country), entry.fromMonth)}
                </span>
              </span>
              <span className="flex flex-wrap gap-2">
                <FormButton type="button" variant="secondary" onClick={() => setEditing(entry)}>
                  {passportCommonMessages(lang).edit}<span className="sr-only normal-case"> {entry.role}</span>
                </FormButton>
                <ConfirmRemoveButton
                  name={entry.role}
                  removed={t.removed}
                  remove={() => removeEmployment(entry.id)}
                />
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="grid justify-items-start gap-2">
        <FormButton type="button" variant="secondary" onClick={() => setEditing("new")}>
          {t.add}
        </FormButton>
        <p className="text-small text-muted-foreground">{t.limit(max)}</p>
      </div>
      <ModalDialog open={editing !== null} onClose={close} title={editing === "new" ? t.add : t.edit}>
        {editing ? <EmploymentForm entry={editing === "new" ? null : editing} countries={countries} onClose={close} /> : null}
      </ModalDialog>
    </div>
  );
}

type EmploymentFormProps = { entry: Entry | null; countries: ReferenceItem[]; onClose: () => void };

function EmploymentForm({ entry, countries, onClose }: EmploymentFormProps) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).employment;
  const common = passportCommonMessages(lang);
  const { form, onSubmit } = usePassportForm(
    employmentFormSchema(lang),
    {
      role: entry?.role ?? "",
      employerName: entry?.employerName ?? "",
      country: entry?.country ?? "",
      fromMonth: entry?.fromMonth ?? "",
      toMonth: entry?.toMonth ?? "",
      current: entry ? entry.toMonth === null : false,
    },
    (values) => (entry ? updateEmployment(entry.id, values) : addEmployment(values)),
    {
      failureTitle: t.failed,
      saved: entry ? t.saved : t.added,
      onSaved: onClose,
    },
  );
  const current = form.watch("current");

  return (
    <form noValidate className="grid gap-4" onSubmit={onSubmit}>
      <InputField control={form.control} name="role" label={passportValidationMessages(lang).fields.role} maxLength={120} />
      <InputField control={form.control} name="employerName" label={t.employerName} maxLength={120} />
      <ComboboxField
        control={form.control}
        name="country"
        label={t.country}
        placeholder={common.chooseCountry}
        options={toOptions(countries)}
      />
      <InputField control={form.control} name="fromMonth" label={t.from} description={t.monthHint} type="month" placeholder="YYYY-MM" />
      <FormField control={form.control} name="toMonth" label={t.to} description={t.monthHint}>
        {(controlProps) => (
          <Input
            type="month"
            placeholder="YYYY-MM"
            className={cn("h-12", controlClassName, current && "bg-muted")}
            {...controlProps}
            value={current ? "" : controlProps.value}
            disabled={current}
          />
        )}
      </FormField>
      <CheckboxField control={form.control} name="current">
        {t.stillWorking}
      </CheckboxField>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit" busy={form.formState.isSubmitting}>
          {t.save}
        </FormButton>
      </div>
    </form>
  );
}

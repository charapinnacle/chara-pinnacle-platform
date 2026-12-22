"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { ConfirmRemoveButton } from "@/components/passport/confirm-remove-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { addEducation, removeEducation, updateEducation } from "@/lib/actions/passport";
import type { Passport } from "@/lib/dal/passport";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportHistoryMessages } from "@/lib/i18n/messages/worker/passport-history";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { useLang } from "@/lib/i18n/use-lang";
import { educationYears } from "@/lib/passport/education";
import { educationFormSchema, FIRST_EDUCATION_YEAR } from "@/lib/validation/passport-extensions";

type Entry = Passport["education"][number];

export function EducationSection({ entries }: { entries: Entry[] }) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).education;
  const [editing, setEditing] = useState<Entry | "new" | null>(null);
  const close = () => setEditing(null);

  return (
    <div className="grid gap-5">
      {entries.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2" aria-label={t.list}>
          {entries.map((entry) => {
            const details = [entry.fieldOfStudy, entry.institution, educationYears(entry, lang)].filter(Boolean).join(", ");
            return (
              <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-1.5">
                <span className="min-w-0 break-words">
                  {entry.qualification} <span className="text-muted-foreground">({details})</span>
                </span>
                <span className="flex flex-wrap gap-2">
                  <FormButton type="button" variant="secondary" onClick={() => setEditing(entry)}>
                    {passportCommonMessages(lang).edit}<span className="sr-only normal-case"> {entry.qualification}</span>
                  </FormButton>
                  <ConfirmRemoveButton name={entry.qualification} removed={t.removed} remove={() => removeEducation(entry.id)} />
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <div className="justify-self-start">
        <FormButton type="button" variant="secondary" onClick={() => setEditing("new")}>
          {t.add}
        </FormButton>
      </div>
      <ModalDialog open={editing !== null} onClose={close} title={editing === "new" ? t.add : t.edit}>
        {editing ? <EducationForm entry={editing === "new" ? null : editing} onClose={close} /> : null}
      </ModalDialog>
    </div>
  );
}

function EducationForm({ entry, onClose }: { entry: Entry | null; onClose: () => void }) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).education;
  const fields = passportValidationMessages(lang).fields;
  const common = passportCommonMessages(lang);
  const { form, onSubmit } = usePassportForm(
    educationFormSchema(lang),
    {
      institution: entry?.institution ?? "",
      qualification: entry?.qualification ?? "",
      fieldOfStudy: entry?.fieldOfStudy ?? "",
      startYear: entry?.startYear ? String(entry.startYear) : "",
      endYear: entry?.endYear ? String(entry.endYear) : "",
    },
    (values) => (entry ? updateEducation(entry.id, values) : addEducation(values)),
    { failureTitle: t.failed, saved: entry ? t.saved : t.added, onSaved: onClose },
  );

  return (
    <form noValidate className="grid gap-4" onSubmit={onSubmit}>
      <InputField control={form.control} name="institution" label={fields.institution} maxLength={160} />
      <InputField
        control={form.control}
        name="qualification"
        label={fields.qualification}
        description={t.qualificationHint}
        maxLength={120}
      />
      <InputField control={form.control} name="fieldOfStudy" label={fields.fieldOfStudy} description={common.optional} maxLength={120} />
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          control={form.control}
          name="startYear"
          label={t.startYear}
          description={t.startYearHint(FIRST_EDUCATION_YEAR)}
          inputMode="numeric"
          maxLength={4}
        />
        <InputField
          control={form.control}
          name="endYear"
          label={t.endYear}
          description={t.endYearHint}
          inputMode="numeric"
          maxLength={4}
        />
      </div>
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

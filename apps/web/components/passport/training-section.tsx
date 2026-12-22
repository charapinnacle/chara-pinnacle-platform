"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { ConfirmRemoveButton } from "@/components/passport/confirm-remove-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { addTraining, removeTraining, updateTraining } from "@/lib/actions/passport";
import type { Passport } from "@/lib/dal/passport";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportHistoryMessages } from "@/lib/i18n/messages/worker/passport-history";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { useLang } from "@/lib/i18n/use-lang";
import { FIRST_TRAINING_YEAR, trainingFormSchema } from "@/lib/validation/passport-extensions";

type Entry = Passport["training"][number];

export function TrainingSection({ entries, max }: { entries: Entry[]; max: number }) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).training;
  const [editing, setEditing] = useState<Entry | "new" | null>(null);
  const close = () => setEditing(null);

  return (
    <div className="grid gap-5">
      {entries.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2" aria-label={t.list}>
          {entries.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-1.5">
              <span className="min-w-0 break-words">
                {entry.course}{" "}
                <span className="text-muted-foreground">
                  ({entry.provider ? `${entry.provider}, ` : ""}
                  {entry.yearCompleted})
                </span>
              </span>
              <span className="flex flex-wrap gap-2">
                <FormButton type="button" variant="secondary" onClick={() => setEditing(entry)}>
                  {passportCommonMessages(lang).edit}<span className="sr-only normal-case"> {entry.course}</span>
                </FormButton>
                <ConfirmRemoveButton name={entry.course} removed={t.removed} remove={() => removeTraining(entry.id)} />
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
        {editing ? <TrainingForm entry={editing === "new" ? null : editing} onClose={close} /> : null}
      </ModalDialog>
    </div>
  );
}

function TrainingForm({ entry, onClose }: { entry: Entry | null; onClose: () => void }) {
  const lang = useLang();
  const t = passportHistoryMessages(lang).training;
  const fields = passportValidationMessages(lang).fields;
  const common = passportCommonMessages(lang);
  const { form, onSubmit } = usePassportForm(
    trainingFormSchema(lang),
    {
      course: entry?.course ?? "",
      provider: entry?.provider ?? "",
      yearCompleted: entry ? String(entry.yearCompleted) : "",
    },
    (values) => (entry ? updateTraining(entry.id, values) : addTraining(values)),
    { failureTitle: t.failed, saved: entry ? t.saved : t.added, onSaved: onClose },
  );

  return (
    <form noValidate className="grid gap-4" onSubmit={onSubmit}>
      <InputField control={form.control} name="course" label={fields.course} maxLength={120} />
      <InputField control={form.control} name="provider" label={fields.provider} description={common.optional} maxLength={120} />
      <InputField
        control={form.control}
        name="yearCompleted"
        label={t.yearCompleted}
        description={t.yearHint(FIRST_TRAINING_YEAR)}
        inputMode="numeric"
        maxLength={4}
      />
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

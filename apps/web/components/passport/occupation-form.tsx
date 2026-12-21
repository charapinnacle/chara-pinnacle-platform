"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { saveOccupation } from "@/lib/actions/passport";
import type { OccupationItem } from "@/lib/dal/reference";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { occupationFormSchema } from "@/lib/validation/passport";

type OccupationFormProps = { occupationId: string | null; occupations: OccupationItem[] };

export function OccupationForm({ occupationId, occupations }: OccupationFormProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).occupation;
  const { form, onSubmit } = usePassportForm(occupationFormSchema(lang), { occupation: occupationId ?? "" }, saveOccupation, {
    failureTitle: t.failed,
    saved: t.saved,
  });

  return (
    <form noValidate className="grid gap-5" onSubmit={onSubmit}>
      <ComboboxField
        control={form.control}
        name="occupation"
        label={t.label}
        description={t.hint}
        placeholder={t.placeholder}
        emptyText={t.empty}
        options={occupations.map(({ code, label, synonyms }) => ({
          value: code,
          label,
          keywords: [code, ...synonyms].join(" "),
        }))}
      />
      <FormButton type="submit" busy={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? passportCommonMessages(lang).saving : t.save}
      </FormButton>
    </form>
  );
}

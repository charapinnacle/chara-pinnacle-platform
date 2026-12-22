"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { SelectField } from "@/components/forms/select-field";
import { ListRow } from "@/components/passport/list-row";
import { usePassportForm } from "@/components/passport/use-passport-form";
import {
  addPreferredEmploymentType,
  addPreferredIndustry,
  removePreferredEmploymentType,
  removePreferredIndustry,
} from "@/lib/actions/passport";
import type { Passport } from "@/lib/dal/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { employmentTypeOptionsIn } from "@/lib/validation/job";
import { preferredEmploymentTypeFormSchema, preferredIndustrySchema } from "@/lib/validation/passport-extensions";

type PreferredIndustriesSectionProps = { selected: string[]; industries: ReferenceItem[]; max: number };

export function PreferredIndustriesSection({ selected, industries, max }: PreferredIndustriesSectionProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).industries;
  const { form, onSubmit } = usePassportForm(preferredIndustrySchema(lang), { industry: "" }, addPreferredIndustry, {
    failureTitle: t.failed,
    saved: t.added,
    resetOnSuccess: true,
  });
  const nameOf = (code: string) => industries.find((industry) => industry.code === code)?.name ?? code;

  return (
    <div className="grid gap-5">
      {selected.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2" aria-label={t.list}>
          {selected.map((code) => (
            <ListRow key={code} name={nameOf(code)} removed={t.removed} remove={() => removePreferredIndustry(code)}>
              {nameOf(code)}
            </ListRow>
          ))}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <ComboboxField
          control={form.control}
          name="industry"
          label={t.label}
          description={t.hint(max)}
          placeholder={t.placeholder}
          options={toOptions(industries.filter(({ code }) => !selected.includes(code)))}
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}

type PreferredEmploymentTypesSectionProps = { selected: Passport["preferredEmploymentTypes"] };

export function PreferredEmploymentTypesSection({ selected }: PreferredEmploymentTypesSectionProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).employmentTypes;
  const labels = jobFieldMessages(lang).employmentTypes;
  const { form, onSubmit } = usePassportForm(
    preferredEmploymentTypeFormSchema(lang),
    { employmentType: "" },
    addPreferredEmploymentType,
    { failureTitle: t.failed, saved: t.added, resetOnSuccess: true },
  );

  return (
    <div className="grid gap-5">
      {selected.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2" aria-label={t.list}>
          {selected.map((type) => (
            <ListRow
              key={type}
              name={labels[type]}
              removed={t.removed}
              remove={() => removePreferredEmploymentType(type)}
            >
              {labels[type]}
            </ListRow>
          ))}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <SelectField
          control={form.control}
          name="employmentType"
          label={t.label}
          placeholder={t.placeholder}
          options={employmentTypeOptionsIn(lang).filter(({ value }) => !selected.includes(value))}
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}

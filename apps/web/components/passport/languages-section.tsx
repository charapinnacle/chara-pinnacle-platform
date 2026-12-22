"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { SelectField } from "@/components/forms/select-field";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { ListRow } from "@/components/passport/list-row";
import { addLanguage, removeLanguage } from "@/lib/actions/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { cefrLevelOptions, languageFormSchema } from "@/lib/validation/passport";

type LanguagesSectionProps = {
  languages: { code: string; level: string }[];
  options: ReferenceItem[];
};

export function LanguagesSection({ languages, options }: LanguagesSectionProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).languages;
  const { form, onSubmit } = usePassportForm(languageFormSchema(lang), { language: "", level: "" }, addLanguage, {
    failureTitle: t.failed,
    saved: t.added,
    resetOnSuccess: true,
  });
  const nameOf = (code: string) => options.find((option) => option.code === code)?.name ?? code;
  const added = new Set(languages.map(({ code }) => code));

  return (
    <div className="grid gap-5">
      {languages.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2">
          {languages.map(({ code, level }) => (
            <ListRow key={code} name={nameOf(code)} removed={t.removed} remove={() => removeLanguage(code)}>
              {nameOf(code)} <span className="text-muted-foreground">({level})</span>
            </ListRow>
          ))}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <ComboboxField
          control={form.control}
          name="language"
          label={t.label}
          placeholder={t.placeholder}
          options={toOptions(options.filter(({ code }) => !added.has(code)))}
        />
        <SelectField
          control={form.control}
          name="level"
          label={t.level}
          placeholder={t.levelPlaceholder}
          options={cefrLevelOptions(lang)}
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}

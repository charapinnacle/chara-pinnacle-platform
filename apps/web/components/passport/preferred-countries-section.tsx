"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { ListRow } from "@/components/passport/list-row";
import { addPreferredCountry, removePreferredCountry } from "@/lib/actions/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { preferredCountrySchema } from "@/lib/validation/passport";

type PreferredCountriesSectionProps = { selected: string[]; countries: ReferenceItem[] };

export function PreferredCountriesSection({ selected, countries }: PreferredCountriesSectionProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).countries;
  const { form, onSubmit } = usePassportForm(preferredCountrySchema(lang), { country: "" }, addPreferredCountry, {
    failureTitle: t.failed,
    saved: t.added,
    resetOnSuccess: true,
  });
  const nameOf = (code: string) => countries.find((country) => country.code === code)?.name ?? code;

  return (
    <div className="grid gap-5">
      {selected.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2">
          {selected.map((code) => (
            <ListRow key={code} name={nameOf(code)} removed={t.removed} remove={() => removePreferredCountry(code)}>
              {nameOf(code)}
            </ListRow>
          ))}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <ComboboxField
          control={form.control}
          name="country"
          label={t.label}
          description={t.hint}
          placeholder={passportCommonMessages(lang).chooseCountry}
          options={toOptions(countries.filter(({ code }) => !selected.includes(code)))}
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}

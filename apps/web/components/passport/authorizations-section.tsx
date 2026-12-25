"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { ListRow } from "@/components/passport/list-row";
import { addAuthorization, removeAuthorization } from "@/lib/actions/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { formatDate } from "@/lib/i18n/format";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { authorizationFormSchema, todayUtc } from "@/lib/validation/passport";

type AuthorizationsSectionProps = {
  authorizations: { country: string; expiresOn: string | null }[];
  countries: ReferenceItem[];
  expiryYears: number;
};

export function AuthorizationsSection({ authorizations, countries, expiryYears }: AuthorizationsSectionProps) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).authorizations;
  const today = todayUtc();
  const { form, onSubmit } = usePassportForm(
    authorizationFormSchema(lang, { today, years: expiryYears }),
    { country: "", expiresOn: "" },
    addAuthorization,
    { failureTitle: t.failed, saved: t.added, resetOnSuccess: true },
  );
  const nameOf = (code: string) => countries.find((country) => country.code === code)?.name ?? code;
  const held = new Set(authorizations.map(({ country }) => country));

  return (
    <div className="grid gap-5">
      {authorizations.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.none}</p>
      ) : (
        <ul className="grid gap-2">
          {authorizations.map(({ country, expiresOn }) => {
            const expired = expiresOn !== null && expiresOn < today;
            return (
              <ListRow
                key={country}
                name={t.name(nameOf(country))}
                removed={t.removed}
                remove={() => removeAuthorization(country)}
              >
                {nameOf(country)}{" "}
                <span className="text-muted-foreground">
                  {expiresOn === null ? t.noExpiry : t.until(formatDate(expiresOn, lang))}
                </span>
                {expired ? <strong className="ms-2 text-destructive">{t.expired}</strong> : null}
              </ListRow>
            );
          })}
        </ul>
      )}
      <form noValidate className="grid gap-4" onSubmit={onSubmit}>
        <ComboboxField
          control={form.control}
          name="country"
          label={t.label}
          placeholder={passportCommonMessages(lang).chooseCountry}
          options={toOptions(countries.filter(({ code }) => !held.has(code)))}
        />
        <InputField
          control={form.control}
          name="expiresOn"
          label={t.expiry}
          description={t.expiryHint}
          type="date"
        />
        <FormButton type="submit" variant="secondary" busy={form.formState.isSubmitting}>
          {t.add}
        </FormButton>
      </form>
    </div>
  );
}

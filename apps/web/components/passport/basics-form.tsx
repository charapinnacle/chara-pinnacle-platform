"use client";

import { useState } from "react";
import { useWatch } from "react-hook-form";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { useCitySuggestions } from "@/components/forms/use-city-suggestions";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { saveBasics } from "@/lib/actions/passport";
import type { ReferenceItem } from "@/lib/dal/reference";
import { passportBasicsMessages } from "@/lib/i18n/messages/worker/passport-basics";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { basicsFormSchema, type BasicsInput } from "@/lib/validation/passport";

type BasicsFormProps = { initial: BasicsInput; countries: ReferenceItem[] };

export function BasicsForm({ initial, countries }: BasicsFormProps) {
  const lang = useLang();
  const t = passportBasicsMessages(lang);
  const common = passportCommonMessages(lang);
  const { form, onSubmit } = usePassportForm(basicsFormSchema(lang), initial, saveBasics, {
    failureTitle: t.failed,
    saved: t.saved,
  });
  const { control, formState } = form;
  const country = useWatch({ control, name: "country" });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(country ?? "", cityQuery);

  return (
    <form noValidate className="grid gap-5" onSubmit={onSubmit}>
      <InputField control={control} name="firstName" label={t.firstName} autoComplete="given-name" />
      <InputField control={control} name="lastName" label={t.lastName} autoComplete="family-name" />
      <InputField
        control={control}
        name="headline"
        label={t.headline}
        description={t.headlineHint}
      />
      <ComboboxField
        control={control}
        name="country"
        label={t.currentCountry}
        placeholder={common.chooseCountry}
        options={toOptions(countries)}
      />
      <ComboboxField
        control={control}
        name="city"
        label={t.city}
        description={t.cityHint}
        placeholder={t.typeCity}
        emptyText={t.noSuggestion}
        options={cities}
        maxLength={100}
        prefiltered
        onQueryChange={setCityQuery}
        freeText
      />
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? common.saving : t.save}
      </FormButton>
    </form>
  );
}

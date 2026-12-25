"use client";

import { useWatch } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { usePassportForm } from "@/components/passport/use-passport-form";
import { saveExperience } from "@/lib/actions/passport";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportSectionsMessages } from "@/lib/i18n/messages/worker/passport-sections";
import { useLang } from "@/lib/i18n/use-lang";
import { availabilityOptions, experienceFormSchema, type ExperienceInput } from "@/lib/validation/passport";

export function ExperienceForm({ initial, windowMonths }: { initial: ExperienceInput; windowMonths: number }) {
  const lang = useLang();
  const t = passportSectionsMessages(lang).experience;
  const schema = experienceFormSchema(lang, { months: windowMonths, saved: initial.availableFrom });
  const { form, onSubmit } = usePassportForm(schema, initial, saveExperience, {
    failureTitle: t.failed,
    saved: t.saved,
  });
  const { control, formState } = form;
  const availability = useWatch({ control, name: "availability" });

  return (
    <form noValidate className="grid gap-5" onSubmit={onSubmit}>
      <InputField control={control} name="yearsExperience" label={t.years} inputMode="numeric" />
      <SelectField
        control={control}
        name="availability"
        label={t.availability}
        placeholder={t.notSet}
        options={availabilityOptions(lang)}
      />
      {availability === "from_date" ? (
        <InputField control={control} name="availableFrom" label={t.availableFrom} type="date" />
      ) : null}
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? passportCommonMessages(lang).saving : t.save}
      </FormButton>
    </form>
  );
}

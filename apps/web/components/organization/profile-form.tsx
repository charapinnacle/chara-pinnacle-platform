"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { useCitySuggestions } from "@/components/forms/use-city-suggestions";
import { updateOrganizationProfile } from "@/lib/actions/organizations";
import type { ReferenceItem } from "@/lib/dal/reference";
import { characterCount } from "@/lib/i18n/character-count";
import { orgFormsMessages } from "@/lib/i18n/messages/company/org-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import {
  DESCRIPTION_MAX_CHARS,
  OTHER_INDUSTRY,
  PARTNER_DESCRIPTION_MIN_CHARS,
  profileSchema,
  type OrganizationProfileInput,
} from "@/lib/validation/organization";

type ProfileFormProps = {
  slug: string;
  defaults: OrganizationProfileInput;
  legalNameLocked: boolean;
  countries: ReferenceItem[];
  industries: ReferenceItem[];
  // A recruitment or staffing company, whose details employers read on its profile rather than candidates on vacancies.
  partner?: boolean;
};

const ids = {
  legalName: "org-legal-name",
  displayName: "org-display-name",
  country: "org-country",
  city: "org-city",
  industry: "org-industry",
  industryOther: "org-industry-other",
  website: "org-website",
  description: "org-description",
} as const satisfies Record<keyof OrganizationProfileInput, string>;

// The labels are those of the registration form, so a company finds its details where it entered them.
export function ProfileForm({ slug, defaults, legalNameLocked, countries, industries, partner = false }: ProfileFormProps) {
  const lang = useLang();
  const t = orgFormsMessages(lang);
  const form = useForm<OrganizationProfileInput>({
    resolver: zodResolver(profileSchema(partner, lang)),
    defaultValues: defaults,
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const [duplicateLegalName, setDuplicateLegalName] = useState(false);
  const descriptionLength = useWatch({ control, name: "description" }).length;
  const [country, industryValue] = useWatch({ control, name: ["country", "industry"] });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(country ?? "", cityQuery);
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.couldNotSave });

  function onSubmit(values: OrganizationProfileInput) {
    return submit(
      () => updateOrganizationProfile(slug, values),
      (result) => {
        setDuplicateLegalName(Boolean(result.duplicateLegalName));
        if (result.saved) {
          reset({ ...values, displayName: result.displayName });
          toast({ title: t.saved });
        } else if (result.message) {
          toastError(t.couldNotSave, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField
        control={control}
        name="legalName"
        id={ids.legalName}
        label={t.legalName}
        autoComplete="organization"
        readOnly={legalNameLocked}
        description={legalNameLocked ? t.legalNameLocked : t.legalNameOpen}
      />
      <InputField
        control={control}
        name="displayName"
        id={ids.displayName}
        label={t.displayName}
        description={partner ? t.displayNameOnProfile : t.displayNameOnVacancies}
      />
      <ComboboxField
        control={control}
        name="country"
        id={ids.country}
        label={t.country}
        placeholder={t.chooseCountry}
        options={toOptions(countries)}
      />
      <ComboboxField
        control={control}
        name="city"
        id={ids.city}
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
      {partner ? null : (
        <ComboboxField
          control={control}
          name="industry"
          id={ids.industry}
          label={t.industry}
          placeholder={t.chooseIndustry}
          emptyText={t.industryNoMatch}
          options={toOptions(industries)}
        />
      )}
      {industryValue === OTHER_INDUSTRY ? (
        <InputField
          control={control}
          name="industryOther"
          id={ids.industryOther}
          label={t.yourIndustry}
          description={t.yourIndustryHint}
        />
      ) : null}
      <InputField control={control} name="website" id={ids.website} label={t.website} type="url" autoComplete="url" />
      <TextareaField
        control={control}
        name="description"
        id={ids.description}
        label={partner ? t.about : t.aboutOptional}
        description={
          partner
            ? t.aboutForEmployers(PARTNER_DESCRIPTION_MIN_CHARS, characterCount(descriptionLength, DESCRIPTION_MAX_CHARS, lang))
            : t.aboutForCandidates(characterCount(descriptionLength, DESCRIPTION_MAX_CHARS, lang))
        }
      />
      {duplicateLegalName ? (
        <Notice tone="info" role="status">
          {t.similarName}
        </Notice>
      ) : null}
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.saving : t.saveProfile}
      </FormButton>
    </form>
  );
}

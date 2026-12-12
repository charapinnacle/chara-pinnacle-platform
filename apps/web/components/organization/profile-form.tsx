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
import { characterCount } from "@/lib/i18n/format";
import { toOptions } from "@/lib/reference-options";
import {
  DESCRIPTION_MAX_CHARS,
  OTHER_INDUSTRY,
  PARTNER_DESCRIPTION_MIN_CHARS,
  profileSchema,
  type OrganizationProfileInput,
} from "@/lib/validation/organization";
import { BRAND_NAME } from "@/lib/brand";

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

const FAILURE = "Could not save the company profile";

// The labels are those of the registration form, so a company finds its details where it entered them.
export function ProfileForm({ slug, defaults, legalNameLocked, countries, industries, partner = false }: ProfileFormProps) {
  const form = useForm<OrganizationProfileInput>({
    resolver: zodResolver(profileSchema(partner)),
    defaultValues: defaults,
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const [duplicateLegalName, setDuplicateLegalName] = useState(false);
  const descriptionLength = useWatch({ control, name: "description" }).length;
  const [country, industryValue] = useWatch({ control, name: ["country", "industry"] });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(country ?? "", cityQuery);
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: FAILURE });

  function onSubmit(values: OrganizationProfileInput) {
    return submit(
      () => updateOrganizationProfile(slug, values),
      (result) => {
        setDuplicateLegalName(Boolean(result.duplicateLegalName));
        if (result.saved) {
          reset({ ...values, displayName: result.displayName });
          toast({ title: "Company profile saved" });
        } else if (result.message) {
          toastError(FAILURE, result.message);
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
        label="Legal company name"
        autoComplete="organization"
        readOnly={legalNameLocked}
        description={
          legalNameLocked
            ? "It cannot be changed once a payment has been started for the company."
            : "It can be changed until a payment is started for the company."
        }
      />
      <InputField
        control={control}
        name="displayName"
        id={ids.displayName}
        label="Display name (optional)"
        description={
          partner
            ? "The name employers see on your profile. Defaults to the legal name."
            : "The name candidates see on your vacancies. Defaults to the legal name."
        }
      />
      <ComboboxField
        control={control}
        name="country"
        id={ids.country}
        label="Country"
        placeholder="Choose a country"
        options={toOptions(countries)}
      />
      <ComboboxField
        control={control}
        name="city"
        id={ids.city}
        label="City (optional)"
        description="Choose the country first: City then suggests its cities, and takes any city you type."
        placeholder="Type a city"
        emptyText="No suggestion"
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
          label="Industry"
          placeholder="Choose an industry"
          emptyText='No match. Type "other" to name your own.'
          options={toOptions(industries)}
        />
      )}
      {industryValue === OTHER_INDUSTRY ? (
        <InputField
          control={control}
          name="industryOther"
          id={ids.industryOther}
          label="Your industry"
          description="In a few words, for example drone inspection. We use it to grow the list."
        />
      ) : null}
      <InputField control={control} name="website" id={ids.website} label="Website (optional)" type="url" autoComplete="url" />
      <TextareaField
        control={control}
        name="description"
        id={ids.description}
        label={partner ? "About your company" : "About your company (optional)"}
        description={`${partner ? `At least ${PARTNER_DESCRIPTION_MIN_CHARS} characters, shown to employers on your profile` : "Plain text, shown to candidates on your vacancies"}. Line breaks are kept. ${characterCount(descriptionLength, DESCRIPTION_MAX_CHARS)}.`}
      />
      {duplicateLegalName ? (
        <Notice tone="info" role="status">
          An organisation with a similar name already exists on {BRAND_NAME}.
        </Notice>
      ) : null}
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? "Saving..." : "Save profile"}
      </FormButton>
    </form>
  );
}

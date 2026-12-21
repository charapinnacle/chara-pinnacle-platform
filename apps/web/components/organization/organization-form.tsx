"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { StepCard } from "@/components/onboarding/step-card";
import { createOrganization, createPartnerOrganization } from "@/lib/actions/organizations";
import type { ReferenceItem } from "@/lib/dal/reference";
import { characterCount } from "@/lib/i18n/character-count";
import { asLocale } from "@/lib/i18n/locale";
import { orgFormsMessages } from "@/lib/i18n/messages/company/org-forms";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { rich } from "@/lib/i18n/rich";
import { toOptions } from "@/lib/reference-options";
import { onboardingPath } from "@/lib/routes";
import {
  DESCRIPTION_MAX_CHARS,
  OTHER_INDUSTRY,
  PARTNER_DESCRIPTION_MIN_CHARS,
  identifierKindOptionsIn,
  companyStepSchema,
  type PartnerOrganizationFormInput,
} from "@/lib/validation/organization";
import type { PartnerType } from "@/lib/validation/sign-up";

type OrganizationFormProps = {
  lang: string;
  countries: ReferenceItem[];
  industries: ReferenceItem[];
  defaultCountry: string;
  partnerType?: PartnerType;
};

const ids = {
  legalName: "org-legal-name",
  displayName: "org-display-name",
  country: "org-country",
  industry: "org-industry",
  industryOther: "org-industry-other",
  website: "org-website",
  identifier: "org-identifier",
  identifierKind: "org-identifier-kind",
  description: "org-description",
} as const satisfies Record<keyof PartnerOrganizationFormInput, string>;

const groupTitleClassName = "mb-5 text-eyebrow text-muted-foreground uppercase";

// The Company step of onboarding. An employer registers as in Phase 1; with partnerType a recruitment or staffing
// company (FR-J1) registers the type it chose at sign-up, which is shown and cannot be changed, with the identifier
// required and the description asked at once.
export function OrganizationForm({ lang, countries, industries, defaultCountry, partnerType }: OrganizationFormProps) {
  const t = orgFormsMessages(lang);
  const form = useForm<PartnerOrganizationFormInput>({
    resolver: zodResolver(companyStepSchema(partnerType !== undefined, lang)),
    defaultValues: {
      legalName: "",
      displayName: "",
      country: defaultCountry,
      industry: "",
      industryOther: "",
      website: "",
      identifier: "",
      identifierKind: "",
      description: "",
    },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const descriptionLength = useWatch({ control, name: "description" }).length;
  const industryValue = useWatch({ control, name: "industry" });
  const [duplicateLegalName, setDuplicateLegalName] = useState(false);
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: t.couldNotCreate,
  });

  function onSubmit() {
    return submit(
      () => {
        const { description, ...values } = form.getValues();
        return partnerType ? createPartnerOrganization({ ...values, description }) : createOrganization(values);
      },
      (result) => {
        setDuplicateLegalName(Boolean(result.duplicateLegalName));
        if (result.message) {
          toastError(t.couldNotCreate, result.message);
        }
      },
    );
  }

  if (duplicateLegalName) {
    return (
      <div className="grid gap-4">
        <p className="text-body">{t.created}</p>
        <Notice tone="info" role="status">
          {t.similarName}
        </Notice>
        <TextLink standalone href={partnerType ? onboardingPath(lang) : onboardingPath(lang, "security")}>
          {t.continue}
        </TextLink>
      </div>
    );
  }

  const legalName = (
    <InputField control={control} name="legalName" id={ids.legalName} label={t.legalName} autoComplete="organization" />
  );
  const displayName = (
    <InputField
      control={control}
      name="displayName"
      id={ids.displayName}
      label={t.displayName}
      description={partnerType ? t.displayNameForPartners : t.displayNameForCandidates}
    />
  );
  const country = (
    <ComboboxField
      control={control}
      name="country"
      id={ids.country}
      label={partnerType ? t.countryBased : t.country}
      placeholder={t.chooseCountry}
      options={toOptions(countries)}
    />
  );
  const industry = (
    <ComboboxField
      control={control}
      name="industry"
      id={ids.industry}
      label={t.industry}
      placeholder={t.chooseIndustry}
      emptyText={t.industryNoMatch}
      options={toOptions(industries)}
    />
  );
  const industryOther =
    industryValue === OTHER_INDUSTRY ? (
      <InputField
        control={control}
        name="industryOther"
        id={ids.industryOther}
        label={t.yourIndustry}
        description={t.yourIndustryHint}
      />
    ) : null;
  const website = (
    <InputField control={control} name="website" id={ids.website} label={t.website} type="url" autoComplete="url" />
  );
  const description = (
    <TextareaField
      control={control}
      name="description"
      id={ids.description}
      label={t.about}
      description={t.aboutForOnboarding(PARTNER_DESCRIPTION_MIN_CHARS, characterCount(descriptionLength, DESCRIPTION_MAX_CHARS, asLocale(lang)))}
    />
  );
  const identifier = (
    <InputField
      control={control}
      name="identifier"
      id={ids.identifier}
      label={partnerType ? t.identifierPartner : t.identifierEmployer}
      description={partnerType ? t.partnerIdentifierHelp : t.identifierHelp}
    />
  );
  const identifierKind = (
    <SelectField
      control={control}
      name="identifierKind"
      id={ids.identifierKind}
      label={t.identifierKind}
      placeholder={t.chooseType}
      options={identifierKindOptionsIn(lang)}
    />
  );

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      {partnerType ? (
        <>
          <StepCard
            title={t.companyDetails}
            hint={rich(t.companyType(formsMessages(lang).organizationTypes[partnerType]), {
              strong: (chunk) => <strong className="font-semibold text-foreground">{chunk}</strong>,
            })}
            columns
          >
            {legalName}
            {displayName}
            {country}
            {website}
            <div className="sm:col-span-2">{description}</div>
          </StepCard>
          <StepCard title={t.registration} columns>
            {identifier}
            {identifierKind}
          </StepCard>
        </>
      ) : (
        <>
          <fieldset className="grid min-w-0 gap-6">
            <legend className={groupTitleClassName}>{t.company}</legend>
            {legalName}
            {displayName}
            {country}
            {industry}
            {industryOther}
            {website}
          </fieldset>
          <div className="border-t pt-8">
            <fieldset className="grid min-w-0 gap-6">
              <legend className={groupTitleClassName}>{t.registration}</legend>
              {identifier}
              {identifierKind}
            </fieldset>
          </div>
        </>
      )}
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.creating : t.continue}
      </FormButton>
    </form>
  );
}

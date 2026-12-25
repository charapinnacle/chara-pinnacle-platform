"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Earth, MapPin, Plane } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import { useForm, useWatch } from "react-hook-form";
import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { toast, toastError } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { CheckboxGroupField } from "@/components/forms/checkbox-group-field";
import { StepActions } from "@/components/onboarding/step-actions";
import { StepCard } from "@/components/onboarding/step-card";
import { ChipsField, type ChipOption } from "@/components/forms/chips-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ListingRemovalNotice } from "@/components/organization/listing-removal-notice";
import { saveWorkforceOffer } from "@/lib/actions/workforce-offer";
import type { UsagePrompt } from "@/lib/billing/limits";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { workforceOfferMessages } from "@/lib/i18n/messages/network/workforce-offer";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import type { PartnerType } from "@/lib/validation/sign-up";
import { sizeBands, staffingTypes, workforceOfferSchema, type WorkforceOfferInput } from "@/lib/validation/workforce-offer";

type WorkforceOfferFormProps = {
  slug: string;
  organizationId: string;
  partnerType: PartnerType;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  languages: ReferenceItem[];
  defaults: WorkforceOfferInput;
  // The listed-occupations limit when it applies.
  occupationsPrompt: UsagePrompt | null;
  billingHref: string;
  // Onboarding continues with the next step; the workforce profile page stays and confirms the save.
  onboarding: boolean;
  // During onboarding, the step before this one.
  backHref?: string;
  // The availability listings per occupation (FR-K3), on the workforce profile page only.
  listingCounts?: Promise<Readonly<Record<string, number>>>;
};

const ids = {
  occupations: "offer-occupations",
  industries: "offer-industries",
  languages: "offer-languages",
  recruitmentType: "offer-recruitment-type",
  staffingService: "offer-staffing-service",
  staffingTypes: "offer-staffing-types",
  sizeBand: "offer-size-band",
  foundedYear: "offer-founded-year",
} as const;

const recruitmentTypeIcons = { local: MapPin, international: Plane, both: Earth } as const;

// What you offer (FR-K2): occupations from the ISCO-08 list with its synonyms (the list of the CHARA Passport), the
// industries and languages from their code lists, the recruitment type, and the staffing types: required for a staffing
// company, shown to a recruitment company once it ticks that it also supplies staff [d2.4]. A failed save keeps the
// selection.
export function WorkforceOfferForm({
  slug,
  organizationId,
  partnerType,
  occupations,
  industries,
  languages,
  defaults,
  occupationsPrompt,
  billingHref,
  onboarding,
  backHref,
  listingCounts,
}: WorkforceOfferFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = workforceOfferMessages(lang);
  const labels = workforceOfferLabels(lang);
  const recruitmentTypeOptions = (["local", "international", "both"] as const).map((value) => ({
    value,
    label: labels.recruitmentTypes[value],
    icon: recruitmentTypeIcons[value],
    description: t.recruitmentTypeDescriptions[value],
  }));
  const staffingTypeOptions = staffingTypes.map((value) => ({ value, label: labels.staffingTypes[value] }));
  const sizeBandOptions = sizeBands.map((value) => ({ value, label: labels.sizeBands[value] }));
  const form = useForm<WorkforceOfferInput>({
    resolver: zodResolver(workforceOfferSchema(partnerType, lang)),
    defaultValues: defaults,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failureTitle });
  const staffingService = useWatch({ control, name: "staffingService" });
  const chosenOccupations = useWatch({ control, name: "occupations" });
  const showStaffingTypes = partnerType === "staffing_company" || staffingService;
  const occupationOptions: ChipOption[] = occupations.map(({ code, label, synonyms }) => ({
    value: code,
    label,
    keywords: [code, ...synonyms].join(" "),
    chip: label,
  }));

  function onSubmit() {
    return submit(
      () => saveWorkforceOffer(slug, form.getValues(), { onboarding }),
      (result) => {
        if (result.message) toastError(t.failureTitle, result.message);
        if (result.saved) {
          form.reset(form.getValues());
          // A removed code took its availability listings with it: the counts and the listings are read again.
          if (listingCounts) router.refresh();
          toast({ title: t.saved });
        }
      },
    );
  }

  const occupationsField = (
    <ChipsField
      control={control}
      name="occupations"
      id={ids.occupations}
      label={partnerType === "recruitment_company" ? t.occupationsRecruit : t.occupationsSupply}
      description={t.occupationsDescription}
      options={occupationOptions}
      placeholder={t.occupationPlaceholder}
      emptyText={t.noMatchingOccupation}
      noneChosen={t.noOccupations}
      noun={labels.occupationNoun}
      limit={occupationsPrompt?.limit ?? null}
      limitNotice={
        occupationsPrompt === null ? null : (
          <UpgradePrompt
            organizationId={organizationId}
            organizationType={partnerType}
            prompt={{ ...occupationsPrompt, used: occupationsPrompt.limit }}
            billingHref={billingHref}
            canUpgrade
          />
        )
      }
    />
  );
  const industriesField = (
    <ChipsField
      control={control}
      name="industries"
      id={ids.industries}
      label={t.industriesLabel}
      options={toOptions(industries)}
      placeholder={t.industryPlaceholder}
      emptyText={t.noMatchingIndustry}
      noneChosen={t.noIndustries}
      noun={labels.industryNoun}
      limit={null}
    />
  );
  const languagesField = (
    <ChipsField
      control={control}
      name="languages"
      id={ids.languages}
      label={partnerType === "recruitment_company" ? t.languagesCandidates : t.languagesWorkers}
      options={toOptions(languages)}
      placeholder={t.languagePlaceholder}
      emptyText={t.noMatchingLanguage}
      noneChosen={t.noLanguages}
      noun={labels.languageNoun}
      limit={null}
    />
  );
  const recruitmentFields = (
    <>
      <RadioGroupField
        control={control}
        name="recruitmentType"
        id={ids.recruitmentType}
        legend={partnerType === "recruitment_company" ? t.recruitmentType : t.supplyType}
        options={recruitmentTypeOptions}
        threeColumns={onboarding}
      />
      {partnerType === "recruitment_company" ? (
        <CheckboxField control={control} name="staffingService" id={ids.staffingService}>
          {t.staffingService}
        </CheckboxField>
      ) : null}
      {showStaffingTypes ? (
        <CheckboxGroupField
          control={control}
          name="staffingTypes"
          id={ids.staffingTypes}
          legend={t.staffingTypesLegend}
          options={staffingTypeOptions}
        />
      ) : null}
    </>
  );
  const sizeField = (
    <SelectField
      control={control}
      name="sizeBand"
      id={ids.sizeBand}
      label={t.companySize}
      placeholder={t.chooseSize}
      options={sizeBandOptions}
    />
  );
  const foundedField = (
    <InputField
      control={control}
      name="foundedYear"
      id={ids.foundedYear}
      label={t.yearFounded}
      inputMode="numeric"
      maxLength={4}
      autoComplete="off"
    />
  );

  return (
    <form noValidate className="grid gap-8" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      {onboarding ? (
        <>
          <StepCard title={t.steps.occupations}>
            {occupationsField}
          </StepCard>
          <StepCard title={t.steps.industriesAndLanguages} columns>
            {industriesField}
            {languagesField}
          </StepCard>
          <StepCard title={t.steps.howYouRecruit}>{recruitmentFields}</StepCard>
          <StepCard title={t.steps.yourCompany} columns>
            {sizeField}
            {foundedField}
          </StepCard>
        </>
      ) : (
        <>
          {occupationsField}
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            {industriesField}
            {languagesField}
          </div>
          {recruitmentFields}
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            {sizeField}
            {foundedField}
          </div>
        </>
      )}
      {listingCounts ? (
        <Suspense fallback={null}>
          <ListingRemovalNotice
            counts={listingCounts}
            saved={formState.defaultValues?.occupations?.filter((code) => code !== undefined) ?? []}
            current={chosenOccupations}
            nameOf={(code) => occupations.find((occupation) => occupation.code === code)?.label ?? code}
          />
        </Suspense>
      ) : null}
      <StepActions backHref={backHref}>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.saving : onboarding ? t.continue : t.save}
        </FormButton>
      </StepActions>
    </form>
  );
}

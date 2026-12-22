"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { toast, toastError } from "@/components/feedback/toast-store";
import { ChipsField } from "@/components/forms/chips-field";
import { StepActions } from "@/components/onboarding/step-actions";
import { StepCard } from "@/components/onboarding/step-card";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ListingRemovalNotice } from "@/components/organization/listing-removal-notice";
import { saveOrganizationGeographies } from "@/lib/actions/geographies";
import type { PlanAllowance, UsagePrompt } from "@/lib/billing/limits";
import type { ReferenceItem } from "@/lib/dal/reference";
import { workforceGeographiesMessages } from "@/lib/i18n/messages/network/workforce-geographies";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { geographiesSchema, type GeographiesInput } from "@/lib/validation/geographies";
import type { PartnerType } from "@/lib/validation/sign-up";

type WhereYouServeFormProps = {
  slug: string;
  organizationId: string;
  partnerType: PartnerType;
  basedIn: string;
  countries: ReferenceItem[];
  defaults: GeographiesInput;
  // The served-countries limit when it applies.
  marketsPrompt: UsagePrompt | null;
  // The served-countries limit of the plan while limits are not enforced: more may be saved, with a warning.
  marketsAllowance: PlanAllowance | null;
  billingHref: string;
  // Onboarding continues with the next step; the workforce profile page stays and confirms the save.
  onboarding: boolean;
  // During onboarding, the step before this one.
  backHref?: string;
  // The availability listings per source country (FR-K3), on the workforce profile page only.
  listingCounts?: Promise<Readonly<Record<string, number>>>;
  // The workforce profile page, where the licence prompt opens the licence form (FR-K1 AC8).
  profilePath?: string;
};

const ids = { sourcesFrom: "geo-sources-from", servesMarket: "geo-serves-market" } as const;

// Where you serve (FR-K1): the country the company is based in comes from the Company step and is only shown; the
// source and served countries are chosen from the code list. A failed save keeps the chosen countries.
export function WhereYouServeForm({
  slug,
  organizationId,
  partnerType,
  basedIn,
  countries,
  defaults,
  marketsPrompt,
  marketsAllowance,
  billingHref,
  onboarding,
  backHref,
  listingCounts,
  profilePath,
}: WhereYouServeFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = workforceGeographiesMessages(lang);
  const [licencePrompts, setLicencePrompts] = useState<string[]>([]);
  const nameOf = (code: string) => countries.find((country) => country.code === code)?.name ?? code;
  const form = useForm<GeographiesInput>({
    resolver: zodResolver(geographiesSchema(partnerType, lang)),
    defaultValues: defaults,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.failureTitle });
  const srOnly = (chunk: string) => <span className="sr-only">{chunk}</span>;
  const sourcesFrom = useWatch({ control, name: "sourcesFrom" });
  const servesMarket = useWatch({ control, name: "servesMarket" });
  const exceeded = marketsAllowance !== null && servesMarket.length > marketsAllowance.limit ? marketsAllowance : null;
  const countryList = {
    options: toOptions(countries),
    placeholder: t.countryPlaceholder,
    emptyText: t.noMatchingCountry,
    noneChosen: t.noCountries,
    noun: workforceOfferLabels(lang).countryNoun,
  };

  function onSubmit() {
    return submit(
      () => saveOrganizationGeographies(slug, form.getValues(), { onboarding }),
      (result) => {
        if (result.message) toastError(t.failureTitle, result.message);
        if (result.saved) {
          const before = formState.defaultValues?.servesMarket ?? [];
          if (profilePath) setLicencePrompts((result.licencePrompts ?? []).filter((code) => !before.includes(code)));
          form.reset(form.getValues());
          // A removed code took its availability listings with it: the counts and the listings are read again.
          if (listingCounts) router.refresh();
          toast({ title: t.saved });
        }
      },
    );
  }

  const basedInField = (
    <dl className="grid gap-1">
      <dt className="text-small font-semibold">{t.basedIn}</dt>
      <dd className="text-body">{basedIn}</dd>
      <dd className="text-small text-muted-foreground">{t.fromCompanyDetails}</dd>
    </dl>
  );
  const sourcesField = (
    <ChipsField
      {...countryList}
      control={control}
      name="sourcesFrom"
      id={ids.sourcesFrom}
      label={t.sourcesQuestion}
      description={t.sourcesDescription}
      limit={null}
    />
  );
  const marketsField = (
    <ChipsField
      {...countryList}
      control={control}
      name="servesMarket"
      id={ids.servesMarket}
      label={t.servedQuestion[partnerType]}
      description={t.servedDescription[partnerType]}
      limit={marketsPrompt?.limit ?? null}
      limitNotice={
        marketsPrompt === null ? null : (
          <UpgradePrompt
            organizationId={organizationId}
            organizationType={partnerType}
            prompt={{ ...marketsPrompt, used: marketsPrompt.limit }}
            billingHref={billingHref}
            canUpgrade
          />
        )
      }
    />
  );

  return (
    <form noValidate className="grid gap-8" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} ids={ids} />
      {onboarding ? (
        <StepCard title={t.countriesStep} columns>
          <div className="sm:col-span-2">{basedInField}</div>
          {sourcesField}
          {marketsField}
        </StepCard>
      ) : (
        <>
          {basedInField}
          {sourcesField}
          {marketsField}
        </>
      )}
      {exceeded ? (
        <Notice tone="warning" role="status">
          <p className="font-medium">
            {exceeded.planName
              ? t.overPlan(servesMarket.length, exceeded.limit, exceeded.planName)
              : t.overUnnamedPlan(servesMarket.length, exceeded.limit)}
          </p>
          <p>{rich(t.notEnforced, { link: (chunk) => <TextLink href={billingHref}>{chunk}</TextLink> })}</p>
        </Notice>
      ) : null}
      {listingCounts ? (
        <Suspense fallback={null}>
          <ListingRemovalNotice
            counts={listingCounts}
            saved={formState.defaultValues?.sourcesFrom?.filter((code) => code !== undefined) ?? []}
            current={sourcesFrom}
            nameOf={nameOf}
          />
        </Suspense>
      ) : null}
      <StepActions backHref={backHref}>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.saving : onboarding ? t.continue : t.save}
        </FormButton>
      </StepActions>
      <div role="status" className="grid gap-3 empty:hidden">
        {licencePrompts.map((code) => (
          <Notice key={code} tone="info" className="grid gap-3">
            <p>{t.licencePrompt(nameOf(code))}</p>
            <div className="flex flex-wrap gap-2">
              <FormButton
                type="button"
                onClick={() => {
                  setLicencePrompts((codes) => codes.filter((item) => item !== code));
                  router.push(`${profilePath}?licence=${code}`, { scroll: false });
                }}
              >
                {rich(t.addLicence(nameOf(code)), { sr: srOnly })}
              </FormButton>
              <FormButton
                type="button"
                variant="secondary"
                onClick={() => setLicencePrompts((codes) => codes.filter((item) => item !== code))}
              >
                {rich(t.later(nameOf(code)), { sr: srOnly })}
              </FormButton>
            </div>
          </Notice>
        ))}
      </div>
    </form>
  );
}

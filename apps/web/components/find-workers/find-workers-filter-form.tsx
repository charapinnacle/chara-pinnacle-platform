"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { TextLink } from "@/components/forms/text-link";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import {
  findWorkersFormDefaults,
  findWorkersFormSchema,
  findWorkersQuery,
  formFindWorkersFilters,
  withoutAdvancedFilters,
  type FindWorkersFormInput,
} from "@/lib/find-workers/search-params";
import type { Locale } from "@/lib/i18n/locale";
import { findWorkersSearchMessages } from "@/lib/i18n/messages/network/find-workers-search";
import { toOptions } from "@/lib/reference-options";
import { findWorkersPath } from "@/lib/routes";
import { employmentTypeOptionsIn } from "@/lib/validation/job";
import { cefrLevelOptions } from "@/lib/validation/passport";

type FindWorkersFilterFormProps = {
  lang: Locale;
  slug: string;
  query: string;
  // The requirement the search was opened from, kept in the address so that cards are saved for it.
  requirementId: string | null;
  advanced: boolean;
  // Where an organisation without the advanced filters sees the plans: its billing page for owners and admins, Pricing else.
  plansHref: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  languages: ReferenceItem[];
};

// The address is the state of the search (FR-Q2 AC10): submitting writes the filters to it and shows the first page.
// Keyword, occupation, countries and availability are for every plan that may search; the others need advanced worker
// search and are shown locked otherwise. Every filter has a visible label.
export function FindWorkersFilterForm(props: FindWorkersFilterFormProps) {
  const { lang, slug, query, requirementId, advanced, plansHref, occupations, industries, countries, languages } = props;
  const t = findWorkersSearchMessages(lang);
  const router = useRouter();
  const [searching, startSearch] = useTransition();
  const form = useForm<FindWorkersFormInput>({
    resolver: zodResolver(findWorkersFormSchema(lang)),
    defaultValues: findWorkersFormDefaults(query),
  });
  const { control, handleSubmit, reset } = form;
  const availability = useWatch({ control, name: "availability" });

  useEffect(() => {
    reset(findWorkersFormDefaults(query));
  }, [query, reset]);

  function search(values: FindWorkersFormInput) {
    const parsed = formFindWorkersFilters(findWorkersFormSchema(lang).parse(values));
    const filters = advanced ? parsed : withoutAdvancedFilters(parsed);
    startSearch(() => router.push(findWorkersPath(lang, slug, findWorkersQuery({ ...filters, requirement: requirementId ?? undefined }))));
  }

  const countryOptions = toOptions(countries);
  const availabilityOptions = [
    { value: "now", label: t.availableNow },
    { value: "by", label: t.availableByDate },
  ];
  const advancedLabels = [t.skills, t.language, t.minExperience, t.industry, t.employmentType, t.mayWorkIn];

  return (
    <form noValidate role="search" aria-label={t.filterWorkers} className="grid gap-5" onSubmit={handleSubmit(search)}>
      <InputField
        control={control}
        name="q"
        id="find-workers-q"
        label={t.searchWorkers}
        type="search"
        maxLength={100}
        placeholder={t.searchPlaceholder}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ComboboxField
          control={control}
          name="occupation"
          id="find-workers-occupation"
          label={t.occupation}
          placeholder={t.anyOccupation}
          emptyText={t.noOccupation}
          options={occupations.map(({ code, label, synonyms }) => ({ value: code, label, keywords: [code, ...synonyms].join(" ") }))}
        />
        <ComboboxField
          control={control}
          name="current_country"
          id="find-workers-current-country"
          label={t.livesIn}
          placeholder={t.anyCountry}
          emptyText={t.noCountry}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="destination"
          id="find-workers-destination"
          label={t.destination}
          placeholder={t.anyDestination}
          emptyText={t.noCountry}
          options={countryOptions}
        />
        <SelectField control={control} name="availability" id="find-workers-availability" label={t.availability} placeholder={t.anyTime} options={availabilityOptions} />
        {availability === "by" ? (
          <InputField control={control} name="available_by" id="find-workers-available-by" label={t.availableBy} type="date" />
        ) : null}
      </div>
      {advanced ? (
        <fieldset className="grid gap-4">
          <legend className="mb-2 text-body font-medium">{t.moreFilters}</legend>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InputField
              control={control}
              name="skills"
              id="find-workers-skills"
              label={t.skills}
              description={t.skillsHint}
              maxLength={600}
            />
            <SelectField
              control={control}
              name="language"
              id="find-workers-language"
              label={t.language}
              placeholder={t.anyLanguage}
              options={languages.map(({ code, name }) => ({ value: code, label: name }))}
            />
            <SelectField control={control} name="language_level" id="find-workers-language-level" label={t.languageLevel} placeholder={t.anyLevel} options={cefrLevelOptions(lang)} />
            <InputField control={control} name="min_experience" id="find-workers-min-experience" label={t.minExperience} inputMode="numeric" />
            <ComboboxField
              control={control}
              name="industry"
              id="find-workers-industry"
              label={t.industry}
              placeholder={t.anyIndustry}
              options={toOptions(industries)}
            />
            <SelectField control={control} name="employment_type" id="find-workers-employment-type" label={t.employmentType} placeholder={t.anyType} options={employmentTypeOptionsIn(lang)} />
            <ComboboxField
              control={control}
              name="work_authorization"
              id="find-workers-work-authorization"
              label={t.mayWorkIn}
              placeholder={t.anyCountry}
              emptyText={t.noCountry}
              options={countryOptions}
            />
          </div>
        </fieldset>
      ) : (
        <div className="grid gap-2" role="group" aria-labelledby="find-workers-locked">
          <p id="find-workers-locked" className="text-small font-medium">
            {t.moreFilters}
          </p>
          <p className="flex flex-wrap items-center gap-x-2 text-small text-muted-foreground">
            <Lock aria-hidden className="size-4" />
            {t.lockedFilters(advancedLabels.join(", "))}
            <TextLink href={plansHref}>{t.seePlans}</TextLink>
          </p>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <FormButton type="submit" busy={searching} className="w-auto sm:px-8">
          {searching ? t.searching : t.showWorkers}
        </FormButton>
      </div>
    </form>
  );
}

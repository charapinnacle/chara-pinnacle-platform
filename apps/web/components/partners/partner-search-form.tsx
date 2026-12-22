"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { CheckboxGroupField } from "@/components/forms/checkbox-group-field";
import { ChipsField } from "@/components/forms/chips-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { partnersSearchMessages } from "@/lib/i18n/messages/public/partners-search";
import { useLang } from "@/lib/i18n/use-lang";
import {
  formFilters,
  partnerDirectoryPath,
  partnerFormDefaults,
  partnerSearchFormSchema,
  type PartnerDirectoryKind,
  type PartnerSearchFormInput,
} from "@/lib/partners/search-params";
import { toOptions } from "@/lib/reference-options";
import { sizeBands, staffingTypes } from "@/lib/validation/workforce-offer";

type PartnerSearchFormProps = {
  lang: string;
  kind: PartnerDirectoryKind;
  query: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  languages: ReferenceItem[];
  advancedOpen: boolean;
};

// The address is the state of the search (FR-L1 AC8): submitting writes the filters to it and shows the first page; going
// back to an earlier address puts its filters back into the form. Every filter keeps a visible label (AC10). The staffing
// directory (FR-L2) offers staffing types and the workforce size in place of language, recruitment type and source
// countries.
export function PartnerSearchForm({ lang, kind, query, occupations, industries, countries, languages, advancedOpen }: PartnerSearchFormProps) {
  const locale = useLang();
  const t = partnersSearchMessages(locale).form;
  const labels = workforceOfferLabels(locale);
  const schema = partnerSearchFormSchema(locale);
  const router = useRouter();
  const [searching, startSearch] = useTransition();
  const [moreOpen, setMoreOpen] = useState(advancedOpen);
  const form = useForm<PartnerSearchFormInput>({
    resolver: zodResolver(schema),
    defaultValues: partnerFormDefaults(query, kind),
  });
  const { control, handleSubmit, reset } = form;
  const countryOptions = toOptions(countries);

  const [openFor, setOpenFor] = useState(query);
  if (openFor !== query) {
    setOpenFor(query);
    setMoreOpen(advancedOpen);
  }

  useEffect(() => {
    reset(partnerFormDefaults(query, kind));
  }, [query, kind, reset]);

  function search(values: PartnerSearchFormInput) {
    startSearch(() => router.push(partnerDirectoryPath(lang, kind, formFilters(schema.parse(values)))));
  }

  return (
    <form
      noValidate
      role="search"
      aria-label={kind === "staffing" ? t.searchStaffing : t.searchRecruitment}
      className="grid gap-5"
      onSubmit={handleSubmit(search, () => setMoreOpen(true))}
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end">
        <ComboboxField
          control={control}
          name="destination"
          id="partner-destination"
          label={t.destination}
          placeholder={t.anyDestination}
          emptyText={t.noMatchingCountry}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="occupation"
          id="partner-occupation"
          label={t.occupation}
          placeholder={t.anyOccupation}
          emptyText={t.noMatchingOccupation}
          options={occupations.map(({ code, label, synonyms }) => ({
            value: code,
            label,
            keywords: [code, ...synonyms].join(" "),
          }))}
        />
        <FormButton type="submit" busy={searching} className="md:w-auto md:px-8">
          {searching ? t.searching : t.search}
        </FormButton>
      </div>

      <div role="group" aria-label={t.filters} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ComboboxField
          control={control}
          name="based_in"
          id="partner-based-in"
          label={t.basedIn}
          placeholder={t.anyCountry}
          emptyText={t.noMatchingCountry}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="industry"
          id="partner-industry"
          label={t.industry}
          placeholder={t.anyIndustry}
          options={toOptions(industries)}
        />
        {kind === "staffing" ? (
          <SelectField
            control={control}
            name="workforce_size"
            id="partner-workforce-size"
            label={t.workforceSize}
            placeholder={t.anySize}
            options={sizeBands.map((value) => ({ value, label: labels.sizeBands[value] }))}
          />
        ) : (
          <>
            <ComboboxField
              control={control}
              name="language"
              id="partner-language"
              label={t.language}
              placeholder={t.anyLanguage}
              emptyText={t.noMatchingLanguage}
              options={toOptions(languages)}
            />
            <SelectField
              control={control}
              name="recruitment"
              id="partner-recruitment"
              label={t.recruitmentType}
              placeholder={t.localAndInternational}
              options={[
                { value: "local", label: labels.recruitmentTypes.local },
                { value: "international", label: labels.recruitmentTypes.international },
              ]}
            />
          </>
        )}
      </div>
      {kind === "staffing" ? (
        <CheckboxGroupField
          control={control}
          name="staffing_type"
          id="partner-staffing-type"
          legend={t.staffingType}
          options={staffingTypes.map((value) => ({ value, label: labels.staffingTypes[value] }))}
        />
      ) : null}

      <details open={moreOpen} onToggle={(event) => setMoreOpen(event.currentTarget.open)} className="group">
        <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 text-body font-medium">
          {t.moreFilters}
          <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="grid gap-5 pt-3">
          {kind === "recruitment" ? (
            <div className="lg:max-w-2xl">
              <ChipsField
                control={control}
                name="sources_from"
                id="partner-sources-from"
                label={t.sourcesFrom}
                description={t.sourcesDescription}
                options={countryOptions}
                placeholder={t.typeACountry}
                emptyText={t.noMatchingCountry}
                noneChosen={t.anyCountryChosen}
                noun={labels.countryNoun}
                limit={null}
              />
            </div>
          ) : null}
          <fieldset className="grid gap-4 sm:grid-cols-2 lg:max-w-2xl">
            <legend className="mb-1 text-h3">{t.workforceCapacity}</legend>
            <p className="text-small text-muted-foreground sm:col-span-2">
              {t.capacityHint}
            </p>
            <InputField control={control} name="capacity" id="partner-capacity" label={t.workersAtLeast} inputMode="numeric" />
            <InputField control={control} name="within_days" id="partner-within-days" label={t.availableWithin} inputMode="numeric" />
          </fieldset>
          <FormButton type="submit" variant="secondary" busy={searching} className="w-auto self-start md:hidden">
            {t.showResults}
          </FormButton>
        </div>
      </details>
    </form>
  );
}

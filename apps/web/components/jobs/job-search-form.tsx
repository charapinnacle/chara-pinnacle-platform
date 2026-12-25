"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useCitySuggestions } from "@/components/forms/use-city-suggestions";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { jobSearchFormMessages } from "@/lib/i18n/messages/public/jobs-search-form";
import {
  formDefaults,
  formFilters,
  searchFormSchema,
  searchPath,
  type SearchFormInput,
} from "@/lib/jobs/search-params";
import { toOptions } from "@/lib/reference-options";
import { employmentTypes, salaryPeriods } from "@/lib/validation/job";

type JobSearchFormProps = {
  lang: string;
  query: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  currencies: ReferenceItem[];
};

const FILTER_FIELDS = [
  "occupation", "industry", "employment_type", "recruitment", "employer", "experience", "salary_min", "accommodation", "visa_support",
] as const;

// The address is the state of the search: the form only edits it. Submitting writes the filters to the address, which
// shows the first page of the new search; going back to an earlier address puts its filters back into the form.
export function JobSearchForm({ lang, query, occupations, industries, countries, currencies }: JobSearchFormProps) {
  const t = jobSearchFormMessages(lang);
  const fields = jobFieldMessages(lang);
  const router = useRouter();
  const [searching, startSearch] = useTransition();
  const [moreOpen, setMoreOpen] = useState(false);
  const [cityQuery, setCityQuery] = useState("");
  const form = useForm<SearchFormInput>({
    resolver: zodResolver(searchFormSchema(lang)),
    defaultValues: formDefaults(query),
  });
  const { control, handleSubmit, reset } = form;
  const country = useWatch({ control, name: "country" });
  const cities = useCitySuggestions(country ?? "", cityQuery);
  const applied = formDefaults(query);
  const activeFilters = FILTER_FIELDS.filter((name) => applied[name]).length;

  useEffect(() => {
    reset(formDefaults(query));
  }, [query, reset]);

  function search(values: SearchFormInput) {
    startSearch(() => router.push(searchPath(lang, formFilters(searchFormSchema(lang).parse(values)))));
  }

  return (
    <form
      noValidate
      role="search"
      aria-label={t.searchJobs}
      className="grid gap-4 rounded-2xl border bg-card p-3 shadow-card sm:p-5"
      onSubmit={handleSubmit(search, () => setMoreOpen(true))}
    >
      <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-start">
        <InputField control={control} name="q" id="search-q" label={t.keyword} hideLabel placeholder={t.keywordPlaceholder} autoComplete="off" />
        <ComboboxField
          control={control}
          name="country"
          id="search-country"
          label={t.country}
          hideLabel
          placeholder={t.anyCountry}
          options={toOptions(countries)}
          noScriptSelect
        />
        {/* Country comes first: once one is chosen, City lists its cities, narrowed only by what is typed since the list
            opened, so a chosen city never hides the others. It still takes any city typed. */}
        <ComboboxField
          control={control}
          name="city"
          id="search-city"
          label={t.city}
          hideLabel
          placeholder={t.anyCity}
          emptyText={t.noSuggestion}
          options={cities}
          inputName="city"
          maxLength={100}
          prefiltered
          onQueryChange={setCityQuery}
          freeText
        />
        <FormButton type="submit" busy={searching} className="md:w-auto md:px-8">
          {searching ? t.searching : t.searchJobs}
        </FormButton>
      </div>

      <details open={moreOpen} onToggle={(event) => setMoreOpen(event.currentTarget.open)} className="group">
        <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 text-body font-medium text-muted-foreground transition-colors hover:text-foreground group-open:text-foreground">
          {t.filters}
          {activeFilters > 0 ? (
            <span className="rounded-full bg-primary px-2 text-xs leading-5 font-semibold text-primary-foreground tabular-nums">
              {activeFilters}
              <span className="sr-only"> {t.active}</span>
            </span>
          ) : null}
          <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="grid gap-5 pt-3">
          <div role="group" aria-label={t.filters} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <ComboboxField
              control={control}
              name="occupation"
              id="search-occupation"
              label={t.occupation}
              hideLabel
              placeholder={t.anyOccupation}
              emptyText={t.noMatchingOccupation}
              options={occupations.map(({ code, label, synonyms }) => ({
                value: code,
                label,
                keywords: [code, ...synonyms].join(" "),
              }))}
            />
            <ComboboxField
              control={control}
              name="industry"
              id="search-industry"
              label={t.industry}
              hideLabel
              placeholder={t.anyIndustry}
              options={toOptions(industries)}
            />
            <SelectField
              control={control}
              name="employment_type"
              id="search-employment-type"
              label={t.employmentType}
              hideLabel
              placeholder={t.anyEmploymentType}
              options={employmentTypes.map((value) => ({ value, label: fields.employmentTypes[value] }))}
            />
            <SelectField
              control={control}
              name="recruitment"
              id="search-recruitment"
              label={t.recruitment}
              hideLabel
              placeholder={t.localAndInternational}
              options={(["local", "international"] as const).map((value) => ({ value, label: fields.recruitment[value] }))}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              control={control}
              name="employer"
              id="search-employer"
              label={t.employer}
              description={t.employerHint}
              autoComplete="off"
            />
            <InputField
              control={control}
              name="experience"
              id="search-experience"
              label={t.experience}
              description={t.experienceHint}
              inputMode="numeric"
              autoComplete="off"
            />
          </div>

          <fieldset className="grid gap-3 sm:grid-cols-3">
            <legend className="mb-3 text-h3">{t.minimumSalary}</legend>
            <InputField control={control} name="salary_min" id="search-salary-min" label={t.salaryAtLeast} inputMode="decimal" />
            <ComboboxField
              control={control}
              name="salary_currency"
              id="search-salary-currency"
              label={t.currency}
              placeholder={t.chooseCurrency}
              options={currencies.map(({ code, name }) => ({ value: code, label: `${code} · ${name}` }))}
            />
            <SelectField
              control={control}
              name="salary_period"
              id="search-salary-period"
              label={t.payPeriod}
              placeholder={t.choosePayPeriod}
              options={salaryPeriods.map((value) => ({ value, label: fields.salaryPeriods[value] }))}
            />
          </fieldset>

          <div className="grid sm:grid-cols-2">
            <CheckboxField control={control} name="accommodation" id="search-accommodation">
              {t.accommodation}
            </CheckboxField>
            <CheckboxField control={control} name="visa_support" id="search-visa-support">
              {t.visaSupport}
            </CheckboxField>
          </div>

          <FormButton type="submit" variant="secondary" busy={searching} className="w-auto self-start md:hidden">
            {t.showResults}
          </FormButton>
        </div>
      </details>
    </form>
  );
}

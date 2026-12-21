"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { jobOrderFilterMessages } from "@/lib/i18n/messages/network/job-order-filters";
import {
  formJobOrderFilters,
  jobOrderFormDefaults,
  jobOrderFormSchema,
  jobOrderQuery,
  type JobOrderFormInput,
} from "@/lib/job-orders/search-params";
import { toOptions } from "@/lib/reference-options";
import { jobOrdersPath } from "@/lib/routes";

type JobOrderFilterFormProps = {
  lang: string;
  slug: string;
  query: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
};

// The address is the state of the marketplace (FR-N1 step Filter, AC7): submitting writes the filters to it and shows the
// first page; going back to an earlier address puts its filters back into the form. Every filter has a visible label
// (AC11). Destination, occupation and source country stay in view; the rest are under More filters, open while one of them is
// set or refused. The verification filter is Phase 3.
export function JobOrderFilterForm({ lang, slug, query, occupations, industries, countries }: JobOrderFilterFormProps) {
  const router = useRouter();
  const t = jobOrderFilterMessages(lang);
  const schema = jobOrderFormSchema(lang);
  const [searching, startSearch] = useTransition();
  const form = useForm<JobOrderFormInput>({
    resolver: zodResolver(schema),
    defaultValues: jobOrderFormDefaults(query),
  });
  const { control, handleSubmit, reset } = form;
  const countryOptions = toOptions(countries);
  const advancedOpen = hasAdvancedFilter(jobOrderFormDefaults(query));
  const [moreOpen, setMoreOpen] = useState(advancedOpen);
  const [openFor, setOpenFor] = useState(query);
  if (openFor !== query) {
    setOpenFor(query);
    setMoreOpen(advancedOpen);
  }

  useEffect(() => {
    reset(jobOrderFormDefaults(query));
  }, [query, reset]);

  function search(values: JobOrderFormInput) {
    startSearch(() => router.push(jobOrdersPath(lang, slug, jobOrderQuery(formJobOrderFilters(schema.parse(values))))));
  }

  return (
    <form
      noValidate
      role="search"
      aria-label={t.filterJobOrders}
      className="grid gap-4"
      onSubmit={handleSubmit(search, () => setMoreOpen(true))}
    >
      <div className="grid gap-4 md:grid-cols-[repeat(3,minmax(0,1fr))_auto] md:items-end">
        <ComboboxField
          control={control}
          name="destination"
          id="job-order-destination"
          label={t.destinationCountry}
          placeholder={t.anyDestination}
          emptyText={t.noMatchingCountry}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="occupation"
          id="job-order-occupation"
          label={t.occupation}
          placeholder={t.anyOccupation}
          emptyText={t.noMatchingOccupation}
          options={occupations.map(({ code, label, synonyms }) => ({ value: code, label, keywords: [code, ...synonyms].join(" ") }))}
        />
        <ComboboxField
          control={control}
          name="source"
          id="job-order-source"
          label={t.sourceCountry}
          placeholder={t.anySourceCountry}
          emptyText={t.noMatchingCountry}
          options={countryOptions}
        />
        <FormButton type="submit" busy={searching} className="md:w-auto md:px-8">
          {searching ? t.filtering : t.showJobOrders}
        </FormButton>
      </div>

      <details open={moreOpen} onToggle={(event) => setMoreOpen(event.currentTarget.open)} className="group">
        <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 text-body font-medium">
          {t.moreFilters}
          <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="grid gap-4 pt-3 sm:grid-cols-2 lg:grid-cols-3">
          <ComboboxField
            control={control}
            name="industry"
            id="job-order-industry"
            label={t.industry}
            placeholder={t.anyIndustry}
            options={toOptions(industries)}
          />
          <SelectField
            control={control}
            name="recruitment"
            id="job-order-recruitment"
            label={t.recruitmentType}
            placeholder={t.localAndInternational}
            options={[
              { value: "local", label: t.local },
              { value: "international", label: t.international },
            ]}
          />
          <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:col-span-1">
            <InputField control={control} name="workers_min" id="job-order-workers-min" label={t.workersAtLeast} inputMode="numeric" />
            <InputField control={control} name="workers_max" id="job-order-workers-max" label={t.workersAtMost} inputMode="numeric" />
          </div>
          <InputField control={control} name="start_from" id="job-order-start-from" label={t.startsOnOrAfter} type="date" />
          <InputField control={control} name="start_to" id="job-order-start-to" label={t.startsOnOrBefore} type="date" />
          <FormButton type="submit" variant="secondary" busy={searching} className="w-auto self-end justify-self-start md:hidden">
            {t.showJobOrders}
          </FormButton>
        </div>
      </details>
    </form>
  );
}

function hasAdvancedFilter(values: JobOrderFormInput): boolean {
  return Boolean(values.industry || values.recruitment || values.workers_min || values.workers_max || values.start_from || values.start_to);
}

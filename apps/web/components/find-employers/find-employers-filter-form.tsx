"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { useActionCall } from "@/components/feedback/use-action-call";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { TextLink } from "@/components/forms/text-link";
import { saveEmployerSearch } from "@/lib/actions/find-employers";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import {
  findEmployersFormDefaults,
  findEmployersFormSchema,
  findEmployersQuery,
  formFindEmployersFilters,
  type FindEmployersFormInput,
} from "@/lib/find-employers/search-params";
import type { Locale } from "@/lib/i18n/locale";
import { findEmployersSearchMessages } from "@/lib/i18n/messages/network/find-employers-search";
import { toOptions } from "@/lib/reference-options";
import { findEmployersPath } from "@/lib/routes";

type FindEmployersFilterFormProps = {
  lang: Locale;
  slug: string;
  query: string;
  advanced: boolean;
  // Where a partner without the advanced filters sees the plans: its billing page for owners and admins, Pricing else.
  plansHref: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
};

function LockedFilter({ id, label, plansHref, lang }: { id: string; label: string; plansHref: string; lang: Locale }) {
  const t = findEmployersSearchMessages(lang);
  return (
    <div className="grid content-start gap-2" role="group" aria-labelledby={id}>
      <p id={id} className="text-small font-medium">
        {label}
      </p>
      <p className="flex flex-wrap items-center gap-x-2 text-small text-muted-foreground">
        <Lock aria-hidden className="size-4" />
        {t.availableOnProfessional}
        <TextLink href={plansHref}>{t.seePlans}</TextLink>
      </p>
    </div>
  );
}

// The address is the state of the search (FR-L3 AC9, AC11): submitting writes the filters to it and shows the first page.
// Destination and industry are for every paid plan; occupation and size, and Save search, need advanced employer
// discovery, and are shown locked otherwise. Every filter has a visible label.
export function FindEmployersFilterForm(props: FindEmployersFilterFormProps) {
  const { lang, slug, query, advanced, plansHref, occupations, industries, countries } = props;
  const t = findEmployersSearchMessages(lang);
  const router = useRouter();
  const [searching, startSearch] = useTransition();
  const { pending: saving, run } = useActionCall(t.notSaved);
  const form = useForm<FindEmployersFormInput>({
    resolver: zodResolver(findEmployersFormSchema(lang)),
    defaultValues: findEmployersFormDefaults(query),
  });
  const { control, handleSubmit, reset } = form;

  useEffect(() => {
    reset(findEmployersFormDefaults(query));
  }, [query, reset]);

  function search(values: FindEmployersFormInput) {
    const filters = formFindEmployersFilters(findEmployersFormSchema(lang).parse(values));
    if (!advanced) {
      filters.occupation = undefined;
      filters.min_workers = undefined;
    }
    startSearch(() => router.push(findEmployersPath(lang, slug, findEmployersQuery(filters))));
  }

  function save(values: FindEmployersFormInput) {
    if (saving) return;
    run(() => saveEmployerSearch(slug, values), t.saved);
  }

  return (
    <form noValidate role="search" aria-label={t.filterEmployers} className="grid gap-5" onSubmit={handleSubmit(search)}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ComboboxField
          control={control}
          name="destination"
          id="find-employers-destination"
          label={t.destination}
          placeholder={t.anyDestination}
          emptyText={t.noCountry}
          options={toOptions(countries)}
        />
        <ComboboxField
          control={control}
          name="industry"
          id="find-employers-industry"
          label={t.industry}
          placeholder={t.anyIndustry}
          options={toOptions(industries)}
        />
        {advanced ? (
          <>
            <ComboboxField
              control={control}
              name="occupation"
              id="find-employers-occupation"
              label={t.occupation}
              placeholder={t.anyOccupation}
              emptyText={t.noOccupation}
              options={occupations.map(({ code, label, synonyms }) => ({ value: code, label, keywords: [code, ...synonyms].join(" ") }))}
            />
            <InputField
              control={control}
              name="min_workers"
              id="find-employers-min-workers"
              label={t.minWorkers}
              inputMode="numeric"
            />
          </>
        ) : (
          <>
            <LockedFilter id="find-employers-occupation-locked" label={t.occupation} plansHref={plansHref} lang={lang} />
            <LockedFilter id="find-employers-size-locked" label={t.minWorkers} plansHref={plansHref} lang={lang} />
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <FormButton type="submit" busy={searching} className="w-auto sm:px-8">
          {searching ? t.searching : t.showEmployers}
        </FormButton>
        {advanced ? (
          <FormButton
            type="button"
            variant="secondary"
            className="w-auto"
            aria-busy={saving || undefined}
            onClick={handleSubmit(save)}
          >
            {t.saveSearch}
          </FormButton>
        ) : null}
      </div>
    </form>
  );
}

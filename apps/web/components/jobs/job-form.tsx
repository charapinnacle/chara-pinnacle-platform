"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch, type FieldErrors, type FieldPath } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { LegalLink } from "@/components/forms/text-link";
import { useCitySuggestions } from "@/components/forms/use-city-suggestions";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { createJob, reportInvalidJobForm, updateJob } from "@/lib/actions/jobs";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { jobFormMessages } from "@/lib/i18n/messages/company/jobs-form";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import {
  employmentTypeOptionsIn,
  jobFormSchema,
  recruitmentPreferenceOptionsIn,
  salaryPeriodOptionsIn,
  type JobFormInput,
  type JobFormValues,
} from "@/lib/validation/job";

type JobFormProps = {
  slug: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  currencies: ReferenceItem[];
  edit?: { jobId: string; values: JobFormInput; jobHref: string };
};

const ids = {
  title: "job-title",
  description: "job-description",
  occupation: "job-occupation",
  industry: "job-industry",
  country: "job-country",
  city: "job-city",
  employmentType: "job-employment-type",
  salaryMin: "job-salary-min",
  salaryMax: "job-salary-max",
  salaryCurrency: "job-salary-currency",
  salaryPeriod: "job-salary-period",
  accommodation: "job-accommodation",
  visaSupport: "job-visa-support",
  recruitmentPreference: "job-recruitment-preference",
  requiredExperience: "job-required-experience",
} as const satisfies Record<keyof JobFormInput, string>;

const defaultValues: JobFormInput = {
  title: "",
  description: "",
  occupation: "",
  industry: "",
  country: "",
  city: "",
  employmentType: "",
  salaryMin: "",
  salaryMax: "",
  salaryCurrency: "",
  salaryPeriod: "",
  accommodation: false,
  visaSupport: false,
  recruitmentPreference: "",
  requiredExperience: "",
};

export function JobForm({ slug, occupations, industries, countries, currencies, edit }: JobFormProps) {
  const lang = useLang();
  const t = jobFormMessages(lang);
  const form = useForm<JobFormInput, unknown, JobFormValues>({
    resolver: zodResolver(jobFormSchema(lang)),
    defaultValues: edit?.values ?? defaultValues,
  });
  const { control, formState, handleSubmit } = form;
  const country = useWatch({ control, name: "country" });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(country ?? "", cityQuery);
  // Read during render: the formState proxy only tracks isDirty once it has been read here.
  const { isDirty } = formState;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.couldNotSave });
  const router = useRouter();

  function onValid() {
    // An update stamps jobs.updated_at, the sitemap lastmod of an open vacancy, so a save without changes sends nothing.
    if (edit && !isDirty) {
      toast({ title: t.noChanges });
      router.push(edit.jobHref);
      return;
    }
    return submit(
      () => (edit ? updateJob(slug, edit.jobId, form.getValues()) : createJob(slug, form.getValues())),
      (result) => {
        if (result.saved && edit) {
          toast({ title: t.saved });
          router.push(edit.jobHref);
          return;
        }
        if (result.message) {
          toastError(t.couldNotSave, result.message);
        }
        const [first] = Object.keys(result.errors ?? {});
        if (first) form.setFocus(first as FieldPath<JobFormInput>);
      },
    );
  }

  function onInvalid(errors: FieldErrors<JobFormInput>) {
    if (edit) return;
    // The refusal is only counted for the validation error rate; it must never get in the way of the person typing.
    reportInvalidJobForm(slug, Object.keys(errors)).catch(() => undefined);
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onValid, onInvalid)}>
      <FormErrorSummary form={form} ids={ids} />
      <Notice tone="info">
        {rich(t.followRules, {
          link: (chunk) => (
            <LegalLink lang={lang} slug="platform-rules" newTabLabel={formsMessages(lang).opensInNewTab}>
              {chunk}
            </LegalLink>
          ),
        })}
      </Notice>

      <InputField control={control} name="title" id={ids.title} label={t.title} />
      <TextareaField control={control} name="description" id={ids.description} label={t.description} description={t.descriptionHint} />
      <ComboboxField
        control={control}
        name="occupation"
        id={ids.occupation}
        label={t.occupation}
        description={t.occupationHint}
        placeholder={t.occupationPlaceholder}
        emptyText={t.noOccupation}
        options={occupations.map(({ code, label, synonyms }) => ({
          value: code,
          label,
          keywords: [code, ...synonyms].join(" "),
        }))}
      />
      <ComboboxField
        control={control}
        name="industry"
        id={ids.industry}
        label={t.industry}
        placeholder={t.industryPlaceholder}
        options={toOptions(industries)}
      />
      <ComboboxField
        control={control}
        name="country"
        id={ids.country}
        label={t.country}
        placeholder={t.countryPlaceholder}
        options={toOptions(countries)}
      />
      <ComboboxField
        control={control}
        name="city"
        id={ids.city}
        label={t.city}
        description={t.cityHint}
        placeholder={t.cityPlaceholder}
        emptyText={t.noSuggestion}
        options={cities}
        maxLength={100}
        prefiltered
        onQueryChange={setCityQuery}
        freeText
      />
      <SelectField
        control={control}
        name="employmentType"
        id={ids.employmentType}
        label={t.employmentType}
        placeholder={t.employmentTypePlaceholder}
        options={employmentTypeOptionsIn(lang)}
      />
      <InputField
        control={control}
        name="requiredExperience"
        id={ids.requiredExperience}
        label={t.requiredExperience}
        description={t.requiredExperienceHint}
        inputMode="numeric"
        autoComplete="off"
      />

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-4 text-h2">{t.salary}</legend>
        <InputField control={control} name="salaryMin" id={ids.salaryMin} label={t.salaryMin} inputMode="decimal" />
        <InputField control={control} name="salaryMax" id={ids.salaryMax} label={t.salaryMax} inputMode="decimal" />
        <ComboboxField
          control={control}
          name="salaryCurrency"
          id={ids.salaryCurrency}
          label={t.currency}
          placeholder={t.currencyPlaceholder}
          options={currencies.map(({ code, name }) => ({ value: code, label: `${code} · ${name}` }))}
        />
        <SelectField
          control={control}
          name="salaryPeriod"
          id={ids.salaryPeriod}
          label={t.payPeriod}
          placeholder={t.payPeriodPlaceholder}
          options={salaryPeriodOptionsIn(lang)}
        />
      </fieldset>

      <div className="grid">
        <CheckboxField control={control} name="accommodation" id={ids.accommodation}>
          {t.accommodation}
        </CheckboxField>
        <CheckboxField control={control} name="visaSupport" id={ids.visaSupport}>
          {t.visaSupport}
        </CheckboxField>
      </div>
      <SelectField
        control={control}
        name="recruitmentPreference"
        id={ids.recruitmentPreference}
        label={t.recruitmentPreference}
        placeholder={t.recruitmentPreferencePlaceholder}
        options={recruitmentPreferenceOptionsIn(lang)}
      />

      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.saving : edit ? t.saveChanges : t.saveVacancy}
      </FormButton>
    </form>
  );
}

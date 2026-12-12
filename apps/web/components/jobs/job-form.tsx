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
import { toOptions } from "@/lib/reference-options";
import {
  employmentTypeOptions,
  jobFormSchema,
  recruitmentPreferenceOptions,
  salaryPeriodOptions,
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
  const form = useForm<JobFormInput, unknown, JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: edit?.values ?? defaultValues,
  });
  const { control, formState, handleSubmit } = form;
  const country = useWatch({ control, name: "country" });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(country ?? "", cityQuery);
  // Read during render: the formState proxy only tracks isDirty once it has been read here.
  const { isDirty } = formState;
  const { submit } = useServerFormSubmit(form, { failureTitle: "Could not save the vacancy" });
  const router = useRouter();

  function onValid() {
    // An update stamps jobs.updated_at, the sitemap lastmod of an open vacancy, so a save without changes sends nothing.
    if (edit && !isDirty) {
      toast({ title: "No changes to save" });
      router.push(edit.jobHref);
      return;
    }
    return submit(
      () => (edit ? updateJob(slug, edit.jobId, form.getValues()) : createJob(slug, form.getValues())),
      (result) => {
        if (result.saved && edit) {
          toast({ title: "Vacancy saved" });
          router.push(edit.jobHref);
          return;
        }
        if (result.message) {
          toastError("Could not save the vacancy", result.message);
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
        Vacancies must follow the{" "}
        <LegalLink slug="platform-rules" newTabLabel="(opens in a new tab)">
          Platform Rules
        </LegalLink>
        .
      </Notice>

      <InputField control={control} name="title" id={ids.title} label="Title" />
      <TextareaField
        control={control}
        name="description"
        id={ids.description}
        label="Description"
        description="50 to 10,000 characters. Plain text; line breaks are kept."
      />
      <ComboboxField
        control={control}
        name="occupation"
        id={ids.occupation}
        label="Occupation"
        description="Search the ISCO-08 list by name, for example welder. Only occupations from the list can be saved."
        placeholder="Search for an occupation"
        emptyText="No matching occupation"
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
        label="Industry"
        placeholder="Choose an industry"
        options={toOptions(industries)}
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
        label="City"
        description="Choose the country first: City then suggests its cities, and takes any city you type."
        placeholder="Type a city"
        emptyText="No suggestion"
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
        label="Employment type"
        placeholder="Choose an employment type"
        options={employmentTypeOptions}
      />
      <InputField
        control={control}
        name="requiredExperience"
        id={ids.requiredExperience}
        label="Required experience (years)"
        description="Optional. A whole number from 0 to 40; leave it empty when the vacancy asks for none."
        inputMode="numeric"
        autoComplete="off"
      />

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-4 text-h2">Salary (optional)</legend>
        <InputField control={control} name="salaryMin" id={ids.salaryMin} label="Salary minimum" inputMode="decimal" />
        <InputField control={control} name="salaryMax" id={ids.salaryMax} label="Salary maximum" inputMode="decimal" />
        <ComboboxField
          control={control}
          name="salaryCurrency"
          id={ids.salaryCurrency}
          label="Currency"
          placeholder="Choose a currency"
          options={currencies.map(({ code, name }) => ({ value: code, label: `${code} · ${name}` }))}
        />
        <SelectField
          control={control}
          name="salaryPeriod"
          id={ids.salaryPeriod}
          label="Pay period"
          placeholder="Choose a pay period"
          options={salaryPeriodOptions}
        />
      </fieldset>

      <div className="grid">
        <CheckboxField control={control} name="accommodation" id={ids.accommodation}>
          Accommodation provided
        </CheckboxField>
        <CheckboxField control={control} name="visaSupport" id={ids.visaSupport}>
          Visa support offered
        </CheckboxField>
      </div>
      <SelectField
        control={control}
        name="recruitmentPreference"
        id={ids.recruitmentPreference}
        label="Recruitment preference"
        placeholder="Choose a recruitment preference"
        options={recruitmentPreferenceOptions}
      />

      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? "Saving vacancy..." : edit ? "Save changes" : "Save vacancy"}
      </FormButton>
    </form>
  );
}

"use client";

import type { Database } from "@chara-pinnacle/db-types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch, type FieldErrors, type FieldPath, type FieldValues } from "react-hook-form";
import { AgencyWorkNotice } from "@/components/compliance/agency-work-notice";
import { toast, toastError } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { ErrorSummary } from "@/components/forms/error-summary";
import { FormButton } from "@/components/forms/form-button";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { summaryItems } from "@/components/forms/summary-items";
import { LegalLink, TextLink, textLinkVariants } from "@/components/forms/text-link";
import { useCitySuggestions } from "@/components/forms/use-city-suggestions";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { agencyWorkRulesFor, type AgencyWorkRule } from "@/lib/compliance/agency-work";
import { saveRequirement } from "@/lib/actions/requirements";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import type { MultiCountryPlan } from "@/lib/dal/requirements";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { requirementFormTexts } from "@/lib/i18n/messages/network/requirement-form";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { requirementValidation } from "@/lib/i18n/messages/network/requirement-validation";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { cn } from "@/lib/utils";
import { toOptions } from "@/lib/reference-options";
import { requirementDraftKey } from "@/lib/requirements/draft-keys";
import { clearRequirementDraft, readRequirementDraft, writeRequirementDraft } from "@/lib/requirements/drafts";
import { ADDITIONAL_COUNTRIES_MAX, multiCountryText } from "@/lib/requirements/limits";
import { employmentTypeOptionsIn, recruitmentPreferenceOptionsIn, salaryPeriodOptionsIn } from "@/lib/validation/job";
import {
  emptyRequirementForm,
  OCCUPATIONS_MAX,
  partnerNeeds,
  requirementFormSchema,
  type RequirementFormInput,
  type RequirementFormValues,
} from "@/lib/validation/requirement";

type RequirementFormProps = {
  slug: string;
  userId: string;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  currencies: ReferenceItem[];
  // Whether the plan offers further destination countries, and which plan does (FR-M4); billingHref leads to a higher
  // plan, for an owner or admin.
  multiCountry: MultiCountryPlan;
  billingHref: string;
  // The agency-work rules of the destination countries, shown once the employer asks for staffing companies.
  agencyWorkRules: readonly AgencyWorkRule[];
  // expectedUpdatedAt is the version the page was loaded with; a save from an older one is refused.
  // status names the next step in the plan notice: a draft is published, a paused requirement reopened.
  edit?: { requirementId: string; values: RequirementFormInput; expectedUpdatedAt: string; status: Database["public"]["Enums"]["requirement_status"] };
};

type Path = FieldPath<RequirementFormInput>;

const ids = {
  title: "requirement-title",
  workersNeeded: "requirement-workers",
  country: "requirement-country",
  cityRegion: "requirement-city-region",
  industry: "requirement-industry",
  skills: "requirement-skills",
  experienceYears: "requirement-experience",
  startDate: "requirement-start-date",
  durationMonths: "requirement-duration",
  employmentType: "requirement-employment-type",
  salaryMin: "requirement-salary-min",
  salaryMax: "requirement-salary-max",
  salaryCurrency: "requirement-salary-currency",
  salaryPeriod: "requirement-salary-period",
  accommodation: "requirement-accommodation",
  workPermitSupport: "requirement-work-permit",
  visaSupport: "requirement-visa",
  recruitmentPreference: "requirement-recruitment-preference",
  partnerNeed: "requirement-partner-need",
} as const;

const destinationId = (index: number) => `requirement-destination-${index}`;
const occupationId = (index: number) => `requirement-occupation-${index}`;
const quantityId = (index: number) => `requirement-quantity-${index}`;

// The list rows keep their own React keys instead of React Hook Form's useFieldArray: Turbopack keeps one react-hook-form
// module for all forms, so useFieldArray would also load with the log-in and sign-up forms, whose chunks the home page
// prefetches (the transferred JavaScript budget of /[lang]).
let lastRowKey = 0;
function rowKeys(count: number): string[] {
  return Array.from({ length: count }, () => `row-${++lastRowKey}`);
}

export function RequirementForm({
  slug,
  userId,
  occupations,
  industries,
  countries,
  currencies,
  multiCountry,
  billingHref,
  agencyWorkRules,
  edit,
}: RequirementFormProps) {
  const lang = useLang();
  const t = requirementFormTexts(lang);
  const newTabLabel = formsMessages(lang).opensInNewTab;
  const platformRulesLink = (chunk: string) => (
    <LegalLink lang={lang} slug="platform-rules" newTabLabel={newTabLabel}>
      {chunk}
    </LegalLink>
  );
  const form = useForm<RequirementFormInput, unknown, RequirementFormValues>({
    resolver: zodResolver(requirementFormSchema(lang)),
    defaultValues: edit?.values ?? emptyRequirementForm,
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const router = useRouter();
  const [removed, setRemoved] = useState("");

  const occupationOptions = useMemo(
    () => occupations.map(({ code, label, synonyms }) => ({ value: code, label, keywords: [code, ...synonyms].join(" ") })),
    [occupations],
  );
  const labelOf = useMemo(() => new Map(occupations.map(({ code, label }) => [code, label])), [occupations]);
  const rows = useWatch({ control, name: "occupations" });
  const workers = useWatch({ control, name: "workersNeeded" });
  const total = rows.reduce((sum, row) => sum + (/^\d+$/.test(row.quantity.trim()) ? Number(row.quantity.trim()) : 0), 0);
  const rowName = (index: number) => labelOf.get(rows[index]?.occupation ?? "") ?? t.occupationFallback(index + 1);
  const countryOptions = useMemo(() => toOptions(countries), [countries]);
  const countryName = useMemo(() => new Map(countries.map(({ code, name }) => [code, name])), [countries]);
  const destinations = useWatch({ control, name: "destinations" });
  const mainCountry = useWatch({ control, name: "country" });
  const partnerNeed = useWatch({ control, name: "partnerNeed" });
  const [cityQuery, setCityQuery] = useState("");
  const cities = useCitySuggestions(mainCountry ?? "", cityQuery);
  const staffingRules =
    partnerNeed === "staffing" || partnerNeed === "both"
      ? [mainCountry, ...destinations.map((row) => row.country)].flatMap((country, index, all) =>
          all.indexOf(country) === index ? agencyWorkRulesFor(agencyWorkRules, country) : [],
        )
      : [];
  const destinationName = (index: number) =>
    countryName.get(destinations[index]?.country ?? "") ?? t.destinationFallback(index + 1);
  const [occupationKeys, setOccupationKeys] = useState(() => rowKeys(rows.length));
  const [destinationKeys, setDestinationKeys] = useState(() => rowKeys(destinations.length));

  const draftKey = requirementDraftKey(userId, slug);

  // The row keys follow the lists of the form store, which a restored draft or Clear the form replaces; adding or
  // removing a row changes them in its handler first, so the other rows keep theirs. They are not compared with the
  // watched lists while rendering: useWatch can lag a render behind setValue, and a row remounted in that render
  // registers its fields again, which put a removed occupation back.
  useEffect(
    () =>
      form.subscribe({
        formState: { values: true },
        callback: ({ values }) => {
          const occupations = values.occupations?.length ?? 0;
          const countries = values.destinations?.length ?? 0;
          setOccupationKeys((keys) => (keys.length === occupations ? keys : rowKeys(occupations)));
          setDestinationKeys((keys) => (keys.length === countries ? keys : rowKeys(countries)));
        },
      }),
    [form],
  );

  useEffect(() => {
    if (edit) return;
    const draft = readRequirementDraft(draftKey);
    if (draft) form.reset(draft);
    return form.subscribe({ formState: { values: true }, callback: ({ values }) => writeRequirementDraft(draftKey, values) });
  }, [draftKey, edit, form]);

  function clearForm() {
    clearRequirementDraft(draftKey);
    form.reset(emptyRequirementForm);
  }

  // A row just added takes the focus once it is rendered, as useFieldArray's append did. Not in a requestAnimationFrame:
  // a frame can come late, after the person (or a test) has moved on, and pull the focus back into the new row, where the
  // next Enter submits the form.
  const focusAfterRender = useRef<Path | null>(null);
  useEffect(() => {
    if (focusAfterRender.current === null) return;
    form.setFocus(focusAfterRender.current);
    focusAfterRender.current = null;
  });

  // After a submit, a changed list is checked again, as React Hook Form does when a field changes.
  const listChange = () => ({ shouldDirty: true, shouldValidate: form.formState.isSubmitted });

  function addRow() {
    const next = [...form.getValues("occupations"), { occupation: "", quantity: "" }];
    setOccupationKeys((keys) => [...keys, ...rowKeys(1)]);
    form.setValue("occupations", next, listChange());
    focusAfterRender.current = `occupations.${next.length - 1}.occupation`;
  }

  function addDestination() {
    const next = [...form.getValues("destinations"), { country: "" }];
    setDestinationKeys((keys) => [...keys, ...rowKeys(1)]);
    form.setValue("destinations", next, listChange());
    focusAfterRender.current = `destinations.${next.length - 1}.country`;
  }

  // The row before the removed one (or the new first row) takes the focus, and the removal is announced.
  function removeRow(index: number) {
    const label = rowName(index);
    setOccupationKeys((keys) => keys.filter((_, i) => i !== index));
    form.setValue("occupations", form.getValues("occupations").filter((_, i) => i !== index), listChange());
    setRemoved(t.removed(label));
    requestAnimationFrame(() => form.setFocus(`occupations.${Math.max(index - 1, 0)}.occupation`));
  }

  function removeDestination(index: number) {
    const label = destinationName(index);
    setDestinationKeys((keys) => keys.filter((_, i) => i !== index));
    form.setValue("destinations", form.getValues("destinations").filter((_, i) => i !== index), listChange());
    setRemoved(t.removed(label));
    requestAnimationFrame(() =>
      index > 0 ? form.setFocus(`destinations.${index - 1}.country`) : document.getElementById("requirement-add-destination")?.focus(),
    );
  }

  function focusField(key: string) {
    if (key === "destinations.root" || key === "destinations") {
      document.getElementById(destinationKeys.length > 0 ? destinationId(0) : "requirement-destinations-heading")?.focus();
      return;
    }
    form.setFocus((key.startsWith("occupations") && !/\.\d+\./.test(key) ? "occupations.0.occupation" : key) as Path);
  }

  function onValid() {
    return submit(
      () => saveRequirement(slug, edit ? { id: edit.requirementId, expectedUpdatedAt: edit.expectedUpdatedAt } : null, form.getValues()),
      (result) => {
        if (result.savedHref) {
          if (!edit) clearRequirementDraft(draftKey);
          toast({ title: edit ? t.savedEdit : t.savedDraft });
          router.push(result.savedHref);
          return;
        }
        if (result.message) toastError(t.failure, result.message);
        const [first] = Object.keys(result.errors ?? {});
        if (first) focusField(first);
      },
    );
  }

  // The occupation list's own error is linked to the first occupation, so the ids are not only the form's field paths.
  const summaryIds: Record<string, string> = {
    title: ids.title,
    workersNeeded: ids.workersNeeded,
    country: ids.country,
    cityRegion: ids.cityRegion,
    industry: ids.industry,
    ...Object.fromEntries(destinationKeys.map((key, index) => [`destinations.${index}.country`, destinationId(index)])),
    "destinations.root": destinationKeys.length > 0 ? destinationId(0) : "requirement-destinations-heading",
    ...Object.fromEntries(
      occupationKeys.flatMap((key, index) => [
        [`occupations.${index}.occupation`, occupationId(index)],
        [`occupations.${index}.quantity`, quantityId(index)],
      ]),
    ),
    "occupations.root": occupationId(0),
    skills: ids.skills,
    experienceYears: ids.experienceYears,
    startDate: ids.startDate,
    durationMonths: ids.durationMonths,
    employmentType: ids.employmentType,
    salaryMin: ids.salaryMin,
    salaryMax: ids.salaryMax,
    salaryCurrency: ids.salaryCurrency,
    salaryPeriod: ids.salaryPeriod,
    recruitmentPreference: ids.recruitmentPreference,
    partnerNeed: ids.partnerNeed,
  };
  const listError = formState.errors.occupations?.root?.message ?? formState.errors.occupations?.message;
  const destinationsError = formState.errors.destinations?.root?.message ?? formState.errors.destinations?.message;
  const errors: FieldErrors = formState.errors;
  const workersCount = /^\d+$/.test(workers.trim()) ? Number(workers.trim()) : null;

  return (
    <form noValidate className="grid gap-8" onSubmit={handleSubmit(onValid)}>
      <ErrorSummary items={summaryItems<FieldValues>(errors, summaryIds)} onSelect={focusField} />
      <Notice tone="info">{rich(t.intro, { link: platformRulesLink })}</Notice>

      <fieldset className="grid gap-6">
        <legend className="mb-4 text-h2">{t.legends.workersAndPlace}</legend>
        <InputField
          control={control}
          name="title"
          id={ids.title}
          label={t.titleOptional}
          description={t.titleHint}
          autoComplete="off"
        />
        <InputField control={control} name="workersNeeded" id={ids.workersNeeded} label={t.numberOfWorkers} inputMode="numeric" />
        <ComboboxField
          control={control}
          name="country"
          id={ids.country}
          label={t.country}
          placeholder={t.countryPlaceholder}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="cityRegion"
          id={ids.cityRegion}
          label={t.cityRegion}
          placeholder={t.cityPlaceholder}
          emptyText={t.noSuggestion}
          options={cities}
          maxLength={100}
          prefiltered
          onQueryChange={setCityQuery}
          freeText
        />
        <ComboboxField
          control={control}
          name="industry"
          id={ids.industry}
          label={t.industry}
          placeholder={t.industryPlaceholder}
          options={toOptions(industries)}
        />
      </fieldset>

      <fieldset className="grid gap-4" aria-describedby={destinationsError ? "requirement-destinations-error" : undefined}>
        <legend id="requirement-destinations-heading" tabIndex={-1} className="mb-2 text-h2">
          {t.legends.furtherDestinations}
        </legend>
        <p className="text-small text-muted-foreground">
          {multiCountry.allowed ? t.mainDestinationMore(ADDITIONAL_COUNTRIES_MAX) : t.mainDestination}
        </p>
        {destinationKeys.length > 0 ? (
          <ul className="grid gap-4">
            {destinationKeys.map((key, index) => (
              <li key={key} className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <ComboboxField
                  control={control}
                  name={`destinations.${index}.country`}
                  id={destinationId(index)}
                  label={t.destinationLabel(index + 2)}
                  placeholder={t.countryPlaceholder}
                  options={countryOptions}
                />
                <FormButton
                  type="button"
                  variant="secondary"
                  className="gap-1.5 sm:mt-7"
                  aria-label={formsMessages(lang).remove(destinationName(index))}
                  onClick={() => removeDestination(index)}
                >
                  <X aria-hidden className="size-4" />
                  {t.remove}
                </FormButton>
              </li>
            ))}
          </ul>
        ) : null}
        {destinationsError ? (
          <p className="text-small font-medium text-destructive" id="requirement-destinations-error">
            {destinationsError}
          </p>
        ) : null}
        {multiCountry.allowed ? (
          <div>
            <FormButton
              type="button"
              variant="secondary"
              id="requirement-add-destination"
              className="gap-2"
              disabled={destinationKeys.length >= ADDITIONAL_COUNTRIES_MAX}
              onClick={addDestination}
            >
              <Plus aria-hidden className="size-4" />
              {t.addDestination}
            </FormButton>
          </div>
        ) : (
          <Notice tone="info">
            {multiCountryText(multiCountry.planName, lang)}{" "}
            {destinationKeys.length > 0 ? `${!edit || edit.status === "draft" ? t.removeToPublish : t.removeToReopen} ` : null}
            <TextLink href={billingHref}>{t.upgrade}</TextLink>
          </Notice>
        )}
      </fieldset>

      <fieldset
        className="grid gap-4"
        aria-describedby={listError ? "requirement-occupations-total requirement-occupations-error" : "requirement-occupations-total"}
      >
        <legend className="mb-2 text-h2">{t.legends.occupations}</legend>
        <p className="text-small text-muted-foreground">{t.occupationsHint(OCCUPATIONS_MAX)}</p>
        <ul className="grid gap-4">
          {occupationKeys.map((key, index) => (
            <li key={key} className="grid gap-4 rounded-xl border p-card sm:grid-cols-[minmax(0,1fr)_9rem_auto] sm:items-start">
              <ComboboxField
                control={control}
                name={`occupations.${index}.occupation`}
                id={occupationId(index)}
                label={t.occupationLabel(index + 1)}
                placeholder={t.occupationPlaceholder}
                emptyText={t.noOccupation}
                options={occupationOptions}
              />
              <InputField
                control={control}
                name={`occupations.${index}.quantity`}
                id={quantityId(index)}
                label={t.quantityOf(rowName(index))}
                inputMode="numeric"
              />
              {occupationKeys.length > 1 ? (
                <FormButton
                  type="button"
                  variant="secondary"
                  className="gap-1.5 sm:mt-7"
                  aria-label={formsMessages(lang).remove(rowName(index))}
                  onClick={() => removeRow(index)}
                >
                  <X aria-hidden className="size-4" />
                  {t.remove}
                </FormButton>
              ) : null}
            </li>
          ))}
        </ul>
        <p id="requirement-occupations-total" aria-live="polite" className="text-small text-muted-foreground">
          {workersCount === null ? t.total(total) : t.totalOf(total, workersCount)}
        </p>
        <p aria-live="polite" className="sr-only">
          {removed}
        </p>
        {listError ? (
          <p className="text-small font-medium text-destructive" id="requirement-occupations-error">
            {listError}
          </p>
        ) : null}
        <div>
          <FormButton
            type="button"
            variant="secondary"
            className="gap-2"
            disabled={occupationKeys.length >= OCCUPATIONS_MAX}
            onClick={addRow}
          >
            <Plus aria-hidden className="size-4" />
            {t.addOccupation}
          </FormButton>
        </div>
      </fieldset>

      <fieldset className="grid gap-6">
        <legend className="mb-4 text-h2">{t.legends.work}</legend>
        <TextareaField
          control={control}
          name="skills"
          id={ids.skills}
          label={t.skillsOptional}
          description={t.skillsHint}
        />
        {formState.errors.skills?.message === requirementValidation(lang).prohibitedCriterion ? (
          <Notice tone="error">{rich(t.prohibitedNotice, { link: platformRulesLink })}</Notice>
        ) : null}
        <InputField control={control} name="experienceYears" id={ids.experienceYears} label={t.experienceOptional} inputMode="numeric" />
        <InputField control={control} name="startDate" id={ids.startDate} label={t.startDate} type="date" />
        <InputField
          control={control}
          name="durationMonths"
          id={ids.durationMonths}
          label={t.durationOptional}
          description={t.durationHint}
          inputMode="numeric"
        />
        <SelectField
          control={control}
          name="employmentType"
          id={ids.employmentType}
          label={t.employmentType}
          placeholder={t.employmentTypePlaceholder}
          options={employmentTypeOptionsIn(lang)}
        />
      </fieldset>

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-4 text-h2">{t.legends.salary}</legend>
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

      <fieldset className="grid">
        <legend className="mb-4 text-h2">{t.legends.support}</legend>
        <CheckboxField control={control} name="accommodation" id={ids.accommodation}>
          {t.accommodation}
        </CheckboxField>
        <CheckboxField control={control} name="workPermitSupport" id={ids.workPermitSupport}>
          {t.workPermit}
        </CheckboxField>
        <CheckboxField control={control} name="visaSupport" id={ids.visaSupport}>
          {t.visa}
        </CheckboxField>
      </fieldset>

      <fieldset className="grid gap-6">
        <legend className="mb-4 text-h2">{t.legends.recruitment}</legend>
        <SelectField
          control={control}
          name="recruitmentPreference"
          id={ids.recruitmentPreference}
          label={t.recruitmentPreference}
          placeholder={t.recruitmentPreferencePlaceholder}
          options={recruitmentPreferenceOptionsIn(lang)}
        />
        <SelectField
          control={control}
          name="partnerNeed"
          id={ids.partnerNeed}
          label={t.partnerNeed}
          placeholder={t.partnerNeedPlaceholder}
          options={partnerNeeds.map((value) => ({ value, label: requirementLabels(lang).partnerNeeds[value] }))}
        />
        <AgencyWorkNotice rules={staffingRules} />
      </fieldset>

      <div className="grid gap-3">
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.saving : edit ? t.saveChanges : t.saveDraft}
        </FormButton>
        {edit ? null : (
          <p className="text-small text-muted-foreground">
            {t.keptInTab}{" "}
            <button type="button" className={cn("cursor-pointer", textLinkVariants())} onClick={clearForm}>
              {t.clearForm}
            </button>
          </p>
        )}
      </div>
    </form>
  );
}

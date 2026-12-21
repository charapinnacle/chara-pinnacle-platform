"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Clock, MessageSquare, Percent, UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { ChipsField } from "@/components/forms/chips-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveStandardTerms, saveTrackRecord } from "@/lib/actions/partner-terms";
import type { ReferenceItem } from "@/lib/dal/reference";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { workforceTermsMessages } from "@/lib/i18n/messages/network/workforce-terms";
import { useLang } from "@/lib/i18n/use-lang";
import {
  standardTermsSchema,
  TERMS_NOTE_MAX,
  trackRecordSchemaIn,
  type StandardTerms,
  type StandardTermsInput,
  type TrackRecordInput,
} from "@/lib/partners/terms-and-record";
import { toOptions } from "@/lib/reference-options";
import { feeModelsByKind, hasAmount, hasCurrency, type FeeModel, type PartnerKind } from "@/lib/responses/presentation";

const feeIcons = {
  fee_per_hire: UserCheck,
  percent_first_year_salary: Percent,
  hourly_rate: Clock,
  monthly_rate: CalendarDays,
  on_request: MessageSquare,
} as const;

const termsIds = {
  feeModel: "terms-fee-model",
  feeAmount: "terms-fee-amount",
  feeCurrency: "terms-fee-currency",
  guaranteeDays: "terms-guarantee",
  minAssignmentWeeks: "terms-assignment",
  note: "terms-note",
} as const;

const recordIds = {
  placementsLastYear: "record-placements",
  countriesPlaced: "record-countries",
} as const;

type StandardTermsFormProps = {
  slug: string;
  kind: PartnerKind;
  terms: StandardTerms | null;
  currencies: ReferenceItem[];
};

// The standard terms of the workforce profile: the fee a company usually charges, shown on its public profile as a
// starting point. A response to a job order still states the fee for that job order.
export function StandardTermsForm({ slug, kind, terms, currencies }: StandardTermsFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = workforceTermsMessages(lang);
  const schema = useMemo(() => standardTermsSchema(kind, lang), [kind, lang]);
  const form = useForm<StandardTermsInput>({
    resolver: zodResolver(schema),
    defaultValues: {
      feeModel: terms?.feeModel ?? "",
      feeAmount: terms?.feeAmount === null || terms === null ? "" : String(terms.feeAmount),
      feeCurrency: terms?.feeCurrency ?? "",
      guaranteeDays: terms?.guaranteeDays === null || terms === null ? "" : String(terms.guaranteeDays),
      minAssignmentWeeks: terms?.minAssignmentWeeks === null || terms === null ? "" : String(terms.minAssignmentWeeks),
      note: terms?.note ?? "",
    },
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.termsFailure });
  const feeModel = useWatch({ control, name: "feeModel" }) as FeeModel | "";
  const placement = feeModel === "fee_per_hire" || feeModel === "percent_first_year_salary";
  const rate = feeModel === "hourly_rate" || feeModel === "monthly_rate";
  const fees = responseLabels(lang);
  const options = feeModelsByKind[kind].map((value) => ({
    value,
    label: fees.feeModels[value],
    description: fees.feeModelDescriptions[value],
    icon: feeIcons[value],
  }));

  function onSubmit() {
    return submit(
      () => saveStandardTerms(slug, form.getValues()),
      (result) => {
        if (result.saved) {
          toast({ title: t.termsSaved });
          router.refresh();
        } else if (result.message) {
          toastError(t.termsFailure, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={termsIds} />
      <div className="grid min-w-0 gap-5">
        <RadioGroupField control={control} name="feeModel" id={termsIds.feeModel} legend={t.usualFee} options={options} />
        {hasAmount(feeModel) ? (
          <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
            <InputField
              control={control}
              name="feeAmount"
              id={termsIds.feeAmount}
              label={feeModel === "percent_first_year_salary" ? t.percentage : t.amount}
              inputMode="decimal"
              placeholder={feeModel === "percent_first_year_salary" ? t.percentPlaceholder : t.amountPlaceholder}
            />
            {hasCurrency(feeModel) ? (
              <ComboboxField
                control={control}
                name="feeCurrency"
                id={termsIds.feeCurrency}
                label={t.currency}
                placeholder={t.chooseCurrency}
                options={toOptions(currencies)}
                emptyText={t.noMatchingCurrency}
              />
            ) : null}
          </div>
        ) : null}
        <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
          {kind !== "staffing" && !rate ? (
            <InputField
              control={control}
              name="guaranteeDays"
              id={termsIds.guaranteeDays}
              label={t.guarantee}
              description={t.guaranteeDescription}
              inputMode="numeric"
              placeholder={t.guaranteePlaceholder}
            />
          ) : null}
          {kind !== "recruitment" && !placement ? (
            <InputField
              control={control}
              name="minAssignmentWeeks"
              id={termsIds.minAssignmentWeeks}
              label={t.assignment}
              description={t.assignmentDescription}
              inputMode="numeric"
              placeholder={t.assignmentPlaceholder}
            />
          ) : null}
        </div>
        <TextareaField
          control={control}
          name="note"
          id={termsIds.note}
          label={t.note}
          description={t.noteDescription(TERMS_NOTE_MAX)}
        />
      </div>
      <div>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.saving : t.saveTerms}
        </FormButton>
      </div>
    </form>
  );
}

type TrackRecordFormProps = {
  slug: string;
  placementsLastYear: number | null;
  countriesPlaced: string[];
  countries: ReferenceItem[];
};

// The track record the company states: placements of the last 12 months and the countries it placed workers in. The
// public profile labels them as stated by the company, apart from the hires counted on the platform.
export function TrackRecordForm({ slug, placementsLastYear, countriesPlaced, countries }: TrackRecordFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = workforceTermsMessages(lang);
  const form = useForm<TrackRecordInput>({
    resolver: zodResolver(trackRecordSchemaIn(lang)),
    defaultValues: {
      placementsLastYear: placementsLastYear === null ? "" : String(placementsLastYear),
      countriesPlaced,
    },
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.recordFailure });

  function onSubmit() {
    return submit(
      () => saveTrackRecord(slug, form.getValues()),
      (result) => {
        if (result.saved) {
          toast({ title: t.recordSaved });
          router.refresh();
        } else if (result.message) {
          toastError(t.recordFailure, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={recordIds} />
      <div className="grid min-w-0 gap-5 sm:grid-cols-2 sm:items-start">
        <InputField
          control={control}
          name="placementsLastYear"
          id={recordIds.placementsLastYear}
          label={t.placements}
          inputMode="numeric"
          placeholder={t.placementsPlaceholder}
        />
        <div className="sm:col-span-2">
          <ChipsField
            control={control}
            name="countriesPlaced"
            id={recordIds.countriesPlaced}
            label={t.countriesPlaced}
            options={toOptions(countries)}
            placeholder={t.countryPlaceholder}
            emptyText={t.noMatchingCountry}
            noneChosen={t.noCountries}
            noun={workforceOfferLabels(lang).countryNoun}
            limit={50}
          />
        </div>
      </div>
      <div>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.saving : t.saveRecord}
        </FormButton>
      </div>
    </form>
  );
}

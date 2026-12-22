"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Clock, MessageSquare, Percent, UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { toast, toastError } from "@/components/feedback/toast-store";
import { CheckboxGroupField } from "@/components/forms/checkbox-group-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ResponseDocuments } from "@/components/responses/response-documents";
import { respondToRequirement, updateMyResponse, type ResponseResult } from "@/lib/actions/responses";
import type { OrganizationType, UsagePrompt } from "@/lib/billing/limits";
import type { ResponseDocument } from "@/lib/dal/responses";
import { characterCount } from "@/lib/i18n/character-count";
import type { Locale } from "@/lib/i18n/locale";
import { responseFormMessages } from "@/lib/i18n/messages/network/response-form";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { toOptions } from "@/lib/reference-options";
import { feeInclusions, feeModelsByKind, hasAmount, hasCurrency, termNeeded, type FeeModel, type PartnerKind } from "@/lib/responses/presentation";
import { todayUtc } from "@/lib/validation/passport";
import { responsePath } from "@/lib/routes";
import {
  CERTIFICATES_MAX,
  emptyResponseForm,
  EXPERIENCE_MAX,
  languageLevels,
  NOTES_MAX,
  responseFormSchema,
  TIMELINE_MAX,
  type KeptValues,
  type ResponseFormInput,
  type ResponseFormValues,
} from "@/lib/validation/response";

const ids = {
  capacity: "response-capacity",
  availableFrom: "response-available-from",
  timelineNote: "response-timeline",
  experienceNote: "response-experience",
  feeModel: "response-fee-model",
  feeAmount: "response-fee-amount",
  feeCurrency: "response-fee-currency",
  notes: "response-notes",
  languageCode: "response-language",
  languageLevel: "response-language-level",
  minExperienceYears: "response-min-experience",
  certificates: "response-certificates",
  feeIncludes: "response-fee-includes",
  guaranteeDays: "response-guarantee",
  leadTimeWeeks: "response-lead-time",
  assignmentWeeks: "response-assignment",
} as const;

const levelOptions = languageLevels.map((level) => ({ value: level, label: level }));

const sendingId = "response-document-sending";

const feeIcons = {
  fee_per_hire: UserCheck,
  percent_first_year_salary: Percent,
  hourly_rate: Clock,
  monthly_rate: CalendarDays,
  on_request: MessageSquare,
} as const;

const feeOptions = (kind: PartnerKind, lang: Locale) => {
  const labels = responseLabels(lang);
  return feeModelsByKind[kind].map((value) => ({
    value,
    label: labels.feeModels[value],
    description: labels.feeModelDescriptions[value],
    icon: feeIcons[value],
  }));
};

type ResponseFormProps = {
  lang: Locale;
  slug: string;
  requirementId: string;
  // A new response, or the edit of a live one from the version the page was loaded with (a save from an older one is
  // refused as stale).
  edit?: { responseId: string; version: number; values: ResponseFormInput; kept: KeptValues };
  workersNeeded: number;
  maxCapacity: number;
  currencies: { code: string; name: string }[];
  // The languages a partner can name for its workers' level.
  languages: { code: string; name: string }[];
  // The currency of the requirement's salary, offered first for the fee.
  defaultCurrency?: string | null;
  documents: ResponseDocument[];
  documentsMax: number;
  // For the upgrade prompt when the monthly limit is reached on submit.
  organization: { id: string; type: OrganizationType; canManage: boolean };
  // A recruitment company quotes a placement fee, a staffing company a rate (getPartnerKind).
  kind: PartnerKind;
  billingHref: string;
  // The id of the reason the response cannot be saved now (an outdated commitment): the button is disabled and described
  // by it.
  blockedBy?: string;
};

// The response form (FR-O2 step Write, AC1 to AC5, AC10, AC11; FR-N2 step Respond): the workers offered within the
// employer's tolerance, from when, the timeline, the experience, the fee model with its amount and currency, notes and
// the supporting documents, with the statement that the platform is not a party next to the fee fields and no payment
// field. Errors show at their fields and in the summary, and the focus goes to the first invalid field; a refusal of the
// server keeps what was entered and the files.
export function ResponseForm({
  lang,
  slug,
  requirementId,
  edit,
  workersNeeded,
  maxCapacity,
  currencies,
  languages,
  defaultCurrency,
  documents,
  documentsMax,
  organization,
  kind,
  billingHref,
  blockedBy,
}: ResponseFormProps) {
  const t = responseFormMessages(lang);
  const today = todayUtc();
  // A kept date from an earlier save may now be past; it stays selectable so that the response can be saved unchanged.
  const earliest = edit?.kept.availableFrom && edit.kept.availableFrom < today ? edit.kept.availableFrom : today;
  const schema = useMemo(() => responseFormSchema({ maxCapacity, kind, kept: edit?.kept, lang }), [maxCapacity, kind, edit?.kept, lang]);
  const form = useForm<ResponseFormInput, unknown, ResponseFormValues>({
    resolver: zodResolver(schema),
    defaultValues: edit?.values ?? { ...emptyResponseForm, feeCurrency: defaultCurrency ?? "" },
  });
  const { control, formState, handleSubmit } = form;
  const failureTitle = edit ? t.notSaved : t.notSent;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle });
  const router = useRouter();
  const [limitReached, setLimitReached] = useState<UsagePrompt | null>(null);
  const [stale, setStale] = useState(false);
  const [pollKey, setPollKey] = useState(0);
  const [sendingFile, setSendingFile] = useState(false);
  // The summary takes the focus after a refusal of the server; after a check of the form the first invalid field does.
  const [refused, setRefused] = useState(false);
  const feeModel = useWatch({ control, name: "feeModel" }) as FeeModel | "";
  const needed = termNeeded(kind, feeModel);
  const experience = useWatch({ control, name: "experienceNote" });
  const currencyOptions = useMemo(() => toOptions(currencies), [currencies]);
  const languageOptions = useMemo(() => languages.map(({ code, name }) => ({ value: code, label: name })), [languages]);
  const inclusionOptions = useMemo(() => {
    const labels = responseLabels(lang).feeInclusions;
    return feeInclusions.map((value) => ({ value, label: labels[value] }));
  }, [lang]);

  function onSubmit(values: ResponseFormValues) {
    if (sendingFile) return;
    setLimitReached(null);
    setStale(false);
    setRefused(false);
    return submit(
      (): Promise<ResponseResult> =>
        edit
          ? updateMyResponse(slug, { responseId: edit.responseId, expectedVersion: edit.version }, values)
          : respondToRequirement(slug, requirementId, values),
      (result) => {
        setRefused(Boolean(result.errors || result.message || result.limitReached));
        if (result.limitReached) {
          setLimitReached(result.limitReached);
          toastError(failureTitle, t.limitReached);
          return;
        }
        if (result.message) {
          setStale(result.retry === "stale");
          if (result.retry === "documents") setPollKey((key) => key + 1);
          toastError(failureTitle, result.message);
          return;
        }
        if (result.responseId) {
          if (result.termsMessage) toastError(edit ? t.savedTermsMissing : t.sentTermsMissing, result.termsMessage);
          else toast({ title: edit ? t.saved : t.sent });
          router.push(responsePath(lang, slug, result.responseId));
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit, () => setRefused(false))}>
      <FormErrorSummary
        form={form}
        ids={ids}
        summaryRef={refused ? summaryRef : undefined}
        action={
          stale ? (
            <FormButton type="button" variant="secondary" className="mt-2 w-auto" onClick={() => window.location.reload()}>
              {t.reload}
            </FormButton>
          ) : null
        }
      />
      <InputField
        control={control}
        name="capacity"
        id={ids.capacity}
        label={t.capacity}
        inputMode="numeric"
        description={t.capacityDescription(workersNeeded, maxCapacity)}
      />
      <InputField control={control} name="availableFrom" id={ids.availableFrom} label={t.availableFrom} type="date" min={earliest} description={t.availableFromDescription} />
      <TextareaField
        control={control}
        name="timelineNote"
        id={ids.timelineNote}
        label={t.timeline}
        description={t.timelineDescription(TIMELINE_MAX)}
      />
      <TextareaField
        control={control}
        name="experienceNote"
        id={ids.experienceNote}
        label={t.experience}
        description={t.experienceDescription(characterCount(experience.length, EXPERIENCE_MAX, lang))}
      />
      <fieldset className="grid gap-5">
        <legend className="mb-1.5 text-h3">{t.skills}</legend>
        <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
          <ComboboxField
            control={control}
            name="languageCode"
            id={ids.languageCode}
            label={t.language}
            placeholder={t.chooseLanguage}
            options={languageOptions}
            emptyText={t.noLanguage}
            description={t.languageDescription}
          />
          <SelectField
            control={control}
            name="languageLevel"
            id={ids.languageLevel}
            label={t.level}
            placeholder={t.chooseLevel}
            options={levelOptions}
          />
          <InputField
            control={control}
            name="minExperienceYears"
            id={ids.minExperienceYears}
            label={t.minExperience}
            inputMode="numeric"
          />
        </div>
        <TextareaField
          control={control}
          name="certificates"
          id={ids.certificates}
          label={t.certificates}
          description={t.certificatesDescription(CERTIFICATES_MAX)}
        />
      </fieldset>
      <fieldset className="grid gap-5">
        <legend className="mb-1.5 text-h3">{t.proposal}</legend>
        <Notice tone="info" role="note">
          {t.notAParty}
        </Notice>
        <RadioGroupField control={control} name="feeModel" id={ids.feeModel} legend={t.feeModel} options={feeOptions(kind, lang)} />
        {hasAmount(feeModel) ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField
              control={control}
              name="feeAmount"
              id={ids.feeAmount}
              label={feeModel === "percent_first_year_salary" ? t.percentage : t.amount}
              inputMode="decimal"
              description={feeModel === "percent_first_year_salary" ? t.percentageDescription : t.amountDescription}
            />
            {hasCurrency(feeModel) ? (
              <ComboboxField
                control={control}
                name="feeCurrency"
                id={ids.feeCurrency}
                label={t.currency}
                placeholder={t.chooseCurrency}
                options={currencyOptions}
                emptyText={t.noCurrency}
              />
            ) : null}
          </div>
        ) : null}
        <CheckboxGroupField
          control={control}
          name="feeIncludes"
          id={ids.feeIncludes}
          legend={t.feeIncludes}
          options={inclusionOptions}
        />
        <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
          {kind !== "staffing" ? (
            <InputField
              control={control}
              name="guaranteeDays"
              id={ids.guaranteeDays}
              label={needed === "guaranteeDays" ? t.guarantee : t.guaranteeOptional}
              inputMode="numeric"
              description={t.guaranteeDescription}
            />
          ) : null}
          {kind !== "recruitment" ? (
            <InputField
              control={control}
              name="assignmentWeeks"
              id={ids.assignmentWeeks}
              label={needed === "assignmentWeeks" ? t.assignment : t.assignmentOptional}
              inputMode="numeric"
              description={t.assignmentDescription}
            />
          ) : null}
          <InputField
            control={control}
            name="leadTimeWeeks"
            id={ids.leadTimeWeeks}
            label={t.leadTime}
            inputMode="numeric"
            description={t.leadTimeDescription}
          />
        </div>
        <TextareaField
          control={control}
          name="notes"
          id={ids.notes}
          label={t.notes}
          description={t.notesDescription(NOTES_MAX)}
        />
      </fieldset>
      <ResponseDocuments
        slug={slug}
        requirementId={requirementId}
        initial={documents}
        max={documentsMax}
        pollKey={pollKey}
        onSendingChange={setSendingFile}
      />
      {limitReached ? (
        <Notice tone="warning" role="status">
          <UpgradePrompt
            organizationId={organization.id}
            organizationType={organization.type}
            prompt={limitReached}
            billingHref={billingHref}
            canUpgrade={organization.canManage}
            focusUpgrade
          />
        </Notice>
      ) : null}
      <p id={sendingId} role="status" className="text-small text-muted-foreground empty:hidden">
        {sendingFile ? (edit ? t.sendingEdit : t.sendingNew) : ""}
      </p>
      <div className="flex flex-wrap gap-3">
        <FormButton
          type="submit"
          className="w-auto"
          busy={formState.isSubmitting}
          disabled={blockedBy !== undefined || sendingFile}
          aria-describedby={[blockedBy, sendingFile ? sendingId : undefined].filter(Boolean).join(" ") || undefined}
        >
          {edit ? t.save : t.send}
        </FormButton>
      </div>
    </form>
  );
}

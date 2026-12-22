"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toastError } from "@/components/feedback/toast-store";
import { ComboboxField } from "@/components/forms/combobox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { runCharaMatch, type CharaMatchResult } from "@/lib/actions/chara-match";
import type { OccupationItem, ReferenceItem } from "@/lib/dal/reference";
import { insightsMatchFormMessages } from "@/lib/i18n/messages/company/insights-match-form";
import { useLang } from "@/lib/i18n/use-lang";
import { toOptions } from "@/lib/reference-options";
import { charaMatchFormSchema, type CharaMatchFormInput, type CharaMatchFormValues } from "@/lib/validation/chara-match";
import { recruitmentPreferenceOptionsIn } from "@/lib/validation/job";

type CharaMatchFormProps = {
  slug: string;
  defaultValues: CharaMatchFormInput;
  occupations: OccupationItem[];
  industries: ReferenceItem[];
  countries: ReferenceItem[];
  // The billing page for an owner or admin, who can change the plan; null for a member.
  billingHref: string | null;
};

const ids = {
  destination: "match-destination",
  industry: "match-industry",
  occupation: "match-occupation",
  workers: "match-workers",
  start: "match-start",
  recruitment: "match-recruitment",
} as const;

// What the employer needs (brief section 7): destination, industry, occupation, number of workers, start and recruitment
// type. A run opens its summary at its own address; a plan without CHARA Match or a used-up limit is said under the form
// instead of any result.
export function CharaMatchForm({ slug, defaultValues, occupations, industries, countries, billingHref }: CharaMatchFormProps) {
  const lang = useLang();
  const t = insightsMatchFormMessages(lang);
  const form = useForm<CharaMatchFormInput, unknown, CharaMatchFormValues>({
    resolver: zodResolver(charaMatchFormSchema(lang)),
    defaultValues,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failureTitle });
  const router = useRouter();
  const [refused, setRefused] = useState<CharaMatchResult["refused"]>();

  const occupationOptions = useMemo(
    () => occupations.map(({ code, label, synonyms }) => ({ value: code, label, keywords: [code, ...synonyms].join(" ") })),
    [occupations],
  );
  const countryOptions = useMemo(() => toOptions(countries), [countries]);
  const industryOptions = useMemo(() => toOptions(industries), [industries]);

  function onValid() {
    setRefused(undefined);
    return submit(
      () => runCharaMatch(slug, form.getValues()),
      (result) => {
        if (result.runHref) {
          router.push(result.runHref);
          return;
        }
        if (result.refused) setRefused(result.refused);
        if (result.message) toastError(t.failureTitle, result.message);
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onValid)} aria-label={t.ariaLabel}>
      <FormErrorSummary form={form} ids={ids} summaryRef={summaryRef} />
      <div className="grid gap-6 sm:grid-cols-2">
        <ComboboxField
          control={control}
          name="destination"
          id={ids.destination}
          label={t.destination}
          placeholder={t.chooseCountry}
          options={countryOptions}
        />
        <ComboboxField
          control={control}
          name="industry"
          id={ids.industry}
          label={t.industry}
          placeholder={t.chooseIndustry}
          options={industryOptions}
        />
        <ComboboxField
          control={control}
          name="occupation"
          id={ids.occupation}
          label={t.occupation}
          placeholder={t.searchOccupation}
          emptyText={t.noOccupation}
          options={occupationOptions}
        />
        <InputField control={control} name="workers" id={ids.workers} label={t.workers} inputMode="numeric" />
        <InputField control={control} name="start" id={ids.start} label={t.start} type="date" />
        <SelectField
          control={control}
          name="recruitment"
          id={ids.recruitment}
          label={t.recruitment}
          placeholder={t.chooseRecruitment}
          options={recruitmentPreferenceOptionsIn(lang)}
        />
      </div>
      <div>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.submitting : t.submit}
        </FormButton>
      </div>
      {refused === "not_in_plan" ? (
        <Notice tone="info" role="status">
          <p>{t.notInPlan}</p>
          <p className="mt-2">{billingHref ? <TextLink href={billingHref}>{t.upgrade}</TextLink> : t.askOwner}</p>
        </Notice>
      ) : refused === "rate_limited" ? (
        <Notice tone="warning" role="alert">
          <p className="font-semibold">{t.tooManySearches}</p>
        </Notice>
      ) : null}
    </form>
  );
}

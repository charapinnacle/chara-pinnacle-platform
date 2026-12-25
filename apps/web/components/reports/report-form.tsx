"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { cardVariants } from "@/components/layout/card";
import { submitReport } from "@/lib/actions/reports";
import { characterCount } from "@/lib/i18n/character-count";
import { reportMessages } from "@/lib/i18n/messages/reports/report";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { characters, cn } from "@/lib/utils";
import {
  DETAILS_MAX_CHARS,
  isFeeDemand,
  reportCategoryOptionsFor,
  reportFormSchemaFor,
  type ReportFormInput,
  type ReportInput,
} from "@/lib/validation/report";
import { BRAND_NAME } from "@/lib/brand";

type ReportFormProps = {
  type: ReportInput["type"];
  // The vacancy, application or path when the page already knows it; the person then has no link to give.
  target?: string;
  // A category chosen by the link that opened the form, for example "Report a fee demand".
  category?: ReportInput["category"];
  signedIn: boolean;
  // The conversation the form was opened from, to go back to after sending.
  backHref?: string;
};

const ids = {
  link: "report-link",
  category: "report-category",
  details: "report-details",
  email: "report-email",
  goodFaith: "report-good-faith",
} as const satisfies Record<keyof ReportFormInput, string>;

// One form for every kind of report: the page decides the kind and whether the target is known. The database checks
// that the target can be reported, and by whom, again.
export function ReportForm({ type, target, category, signedIn, backHref }: ReportFormProps) {
  const lang = useLang();
  const t = reportMessages(lang);
  const form = useForm<ReportFormInput>({
    resolver: zodResolver(reportFormSchemaFor(type, target !== undefined, lang)),
    defaultValues: { link: "", category: category ?? "", details: "", email: "", goodFaith: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const length = characters(useWatch({ control, name: "details" }));
  const [reference, setReference] = useState<string | null>(null);
  const received = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reference) received.current?.focus();
  }, [reference]);

  function onSubmit(values: ReportFormInput) {
    return submit(
      () => submitReport({ type, target: target ?? values.link, category: values.category, details: values.details, email: signedIn ? "" : values.email, goodFaith: values.goodFaith }),
      (result) => {
        if (result.reference) setReference(result.reference);
      },
    );
  }

  if (reference) {
    return (
      <div ref={received} tabIndex={-1} role="status" className={cn(cardVariants({ padding: "lg", elevated: true }), "outline-none")}>
        <h2 className="text-h2">{t.receivedTitle}</h2>
        <p className="text-body">
          {rich(t.referenceIs(reference), {
            ref: (text) => (
              <strong dir="ltr" className="font-mono">
                {text}
              </strong>
            ),
          })}
        </p>
        {isFeeDemand(form.getValues("category")) ? <p className="text-body">{t.feeFirst}</p> : null}
        {signedIn ? (
          <p className="text-body text-muted-foreground">
            {rich(t.toldHere, { link: (text) => <TextLink href={`/${lang}/reports`}>{text}</TextLink> })}
          </p>
        ) : (
          <p className="text-body text-muted-foreground">{t.keepNumber}</p>
        )}
        {backHref ? (
          <TextLink standalone href={backHref}>
            {t.backToConversation}
          </TextLink>
        ) : (
          <TextLink standalone href={`/${lang}/trust-safety`}>
            {t.backToTrustSafety}
          </TextLink>
        )}
      </div>
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      {target === undefined ? (
        <InputField
          control={control}
          name="link"
          id={ids.link}
          autoComplete="off"
          label={type === "content" ? t.links.content.label : type === "company" ? t.links.company.label : t.links.job.label}
          description={
            type === "content" ? t.links.content.description(BRAND_NAME) : type === "company" ? t.links.company.description : t.links.job.description
          }
        />
      ) : null}
      <SelectField
        control={control}
        name="category"
        id={ids.category}
        label={t.whatIsWrong}
        placeholder={t.chooseCategoryPlaceholder}
        options={reportCategoryOptionsFor(type, lang)}
      />
      <TextareaField
        control={control}
        name="details"
        id={ids.details}
        label={t.details}
        description={t.detailsDescription(
          DETAILS_MAX_CHARS,
          type === "profile" ? t.profileAdvice : t.noPasswords,
          characterCount(length, DETAILS_MAX_CHARS, lang),
        )}
      />
      {signedIn ? null : (
        <InputField
          control={control}
          name="email"
          id={ids.email}
          label={t.email}
          type="email"
          autoComplete="email"
          description={t.emailDescription}
        />
      )}
      <CheckboxField control={control} name="goodFaith" id={ids.goodFaith}>
        {t.goodFaith}
      </CheckboxField>
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.sending : t.submit}
      </FormButton>
    </form>
  );
}

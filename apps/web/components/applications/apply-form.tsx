"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { HiringRuleNotice } from "@/components/applications/hiring-rule-notice";
import { NotAcceptingNotice } from "@/components/applications/not-accepting-notice";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { CheckboxGroupField } from "@/components/forms/checkbox-group-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { applyToVacancy } from "@/lib/actions/applications";
import type { RefusalLink } from "@/lib/applications/apply-refusal";
import type { ApplyDocument } from "@/lib/dal/applications";
import type { HiringRule } from "@/lib/dal/hiring-rules";
import { characterCount } from "@/lib/i18n/character-count";
import { asLocale } from "@/lib/i18n/locale";
import { applyFormMessages } from "@/lib/i18n/messages/worker/apply-form";
import { rich } from "@/lib/i18n/rich";
import { applyFormSchema, type ApplyFormInput, type ApplyLimits } from "@/lib/validation/application";

type ApplyFormProps = {
  jobId: string;
  lang: string;
  employerName: string;
  limits: ApplyLimits;
  documents: ApplyDocument[];
  hiringRule: HiringRule | null;
};

const ids = { coverNote: "apply-cover-note", documentIds: "apply-documents", consent: "apply-consent" } as const;

export function ApplyForm({ jobId, lang, employerName, limits, documents, hiringRule }: ApplyFormProps) {
  const locale = asLocale(lang);
  const t = applyFormMessages(locale);
  const schema = useMemo(() => applyFormSchema(limits, asLocale(lang)), [limits, lang]);
  const form = useForm<ApplyFormInput>({
    resolver: zodResolver(schema),
    defaultValues: { coverNote: "", documentIds: [], consent: false },
  });
  const [notOpen, setNotOpen] = useState(false);
  const [links, setLinks] = useState<RefusalLink[]>([]);
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failureTitle });
  const noteLength = useWatch({ control, name: "coverNote" }).length;

  function onValid() {
    setLinks([]);
    return submit(
      () => applyToVacancy(jobId, form.getValues()),
      (result) => {
        if (result.notOpen) setNotOpen(true);
        setLinks(result.links ?? []);
        const [first] = Object.keys(result.errors ?? {});
        if (first) form.setFocus(first as FieldPath<ApplyFormInput>);
      },
    );
  }

  if (notOpen) return <NotAcceptingNotice lang={lang} />;

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onValid)}>
      <FormErrorSummary
        form={form}
        summaryRef={summaryRef}
        ids={ids}
        action={
          links.length > 0 ? (
            <ul role="list" className="grid">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <TextLink tone="destructive" className="block py-2" href={href}>
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          ) : null
        }
      />

      <TextareaField
        control={control}
        name="coverNote"
        id={ids.coverNote}
        label={t.coverNote}
        description={characterCount(noteLength, limits.coverNoteMaxChars, locale)}
      />

      {documents.length > 0 ? (
        <CheckboxGroupField
          control={control}
          name="documentIds"
          id={ids.documentIds}
          legend={t.documents}
          options={documents.map(({ id, title }) => ({ value: id, label: title }))}
        />
      ) : (
        <p className="text-body">
          {rich(t.noDocuments, { link: (chunk) => <TextLink href={`/${lang}/passport#documents`}>{chunk}</TextLink> })}
        </p>
      )}

      <CheckboxField control={control} name="consent" id={ids.consent}>
        {t.consent(employerName)}
      </CheckboxField>

      <Notice tone="info">{t.crossBorder}</Notice>

      {hiringRule ? <HiringRuleNotice lang={lang} hiringRule={hiringRule} /> : null}

      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.submitting : t.submit}
      </FormButton>
    </form>
  );
}

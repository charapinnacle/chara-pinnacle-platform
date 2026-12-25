"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { CheckboxGroupField } from "@/components/forms/checkbox-group-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { approveSubmission } from "@/lib/actions/submissions";
import type { ApplyDocument } from "@/lib/dal/applications";
import { submissionAnswerMessages } from "@/lib/i18n/messages/network/submission-answer";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { approveFormSchema, type ApproveFormInput, type ApproveFormOutput } from "@/lib/validation/submission";

const ids = { documentIds: "approve-documents", consent: "approve-consent" } as const;

type ApproveRequestFormProps = {
  submissionId: string;
  // Who receives the profile: the employer's name when it shows it, otherwise null for the employer of the requirement.
  recipient: string | null;
  documents: ApplyDocument[];
  documentsMax: number;
};

// The candidate approves the request (FR-O4 step Approve, AC5): what will be shared is listed before the approval, the
// documents are the candidate's choice (none is allowed: the employer then reads the profile only), and the consent to
// the sharing notice for this submission is the confirmation (NFR-C4).
export function ApproveRequestForm({ submissionId, recipient, documents, documentsMax }: ApproveRequestFormProps) {
  const lang = useLang();
  const t = submissionAnswerMessages(lang);
  const consent = recipient === null ? t.consentEmployer : t.consent(recipient);
  const schema = useMemo(() => approveFormSchema(documentsMax, lang), [documentsMax, lang]);
  const form = useForm<ApproveFormInput, undefined, ApproveFormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { documentIds: [], consent: false },
  });
  const [missing, setMissing] = useState<{ label: string; section: string }[]>([]);
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notApproved });

  function onValid(values: ApproveFormOutput) {
    setMissing([]);
    return submit(
      () => approveSubmission(submissionId, values),
      (result) => {
        setMissing(result.missing ?? []);
        if (result.done) toast({ title: t.approved, description: recipient === null ? t.employerCanNowRead : t.canNowRead(recipient) });
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onValid)}>
      <FormErrorSummary
        form={form}
        summaryRef={summaryRef}
        ids={ids}
        action={
          missing.length > 0 ? (
            <ul role="list" className="grid">
              {missing.map(({ label, section }) => (
                <li key={label}>
                  <TextLink tone="destructive" className="block py-2" href={`/${lang}/passport#${section}`}>
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          ) : null
        }
      />

      <div className="grid gap-2">
        <h3 className="text-h3">{t.whatShared}</h3>
        <ul className="grid list-disc gap-1 ps-5 text-body">
          <li>{t.sharedProfile}</li>
          <li>{t.sharedDocuments}</li>
        </ul>
        <p className="text-body text-muted-foreground">{t.notShared}</p>
      </div>

      {documents.length > 0 ? (
        <CheckboxGroupField
          control={control}
          name="documentIds"
          id={ids.documentIds}
          legend={t.documentsLegend}
          options={documents.map(({ id, title }) => ({ value: id, label: title }))}
        />
      ) : (
        <p className="text-body">
          {rich(t.noDocuments, { link: (chunk) => <TextLink href={`/${lang}/passport#documents`}>{chunk}</TextLink> })}
        </p>
      )}

      <CheckboxField
        control={control}
        name="consent"
        id={ids.consent}
        accessibleName={consent.replace(/<\/?link>/g, "")}
      >
        <span>
          {rich(consent, {
            link: (chunk) => (
              <TextLink href={`/${lang}/legal/sharing-notice`} className="relative z-10">
                {chunk}
              </TextLink>
            ),
          })}
        </span>
      </CheckboxField>

      <FormButton type="submit" className="w-auto justify-self-start" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.approving : t.approveAndShare}
      </FormButton>
    </form>
  );
}

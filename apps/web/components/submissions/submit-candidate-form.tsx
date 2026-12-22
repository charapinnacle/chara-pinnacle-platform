"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { submitCandidate } from "@/lib/actions/submissions";
import type { OrganizationType, UsagePrompt } from "@/lib/billing/limits";
import { characterCount } from "@/lib/i18n/character-count";
import { submissionRequestFormMessages } from "@/lib/i18n/messages/network/submission-request-form";
import { useLang } from "@/lib/i18n/use-lang";
import { characters } from "@/lib/utils";
import {
  CANDIDATE_EMAIL_MAX,
  SUBMISSION_NOTE_MAX,
  submitCandidateFormSchemaIn,
  type SubmitCandidateFormInput,
  type SubmitCandidateFormOutput,
} from "@/lib/validation/submission";

const ids = { email: "submission-email", note: "submission-note" } as const;

type SubmitCandidateFormProps = {
  slug: string;
  requirementId: string;
  organization: { id: string; type: OrganizationType; canManage: boolean };
  billingHref: string;
  // The ids of the reasons the request cannot be sent now (an outdated commitment, the month's limit): Send request is
  // disabled and described by them.
  blockedBy?: string;
};

// The partner's request to a candidate (FR-O4 step Request, AC12): the address and an optional note the candidate reads
// (and the employer after the approval). The answer is "Request sent" whatever the address is (AC2); the form is then
// emptied for the next candidate. A double press sends one request: the second waits for the first, and the database
// answers the same address with the request already sent.
export function SubmitCandidateForm({ slug, requirementId, organization, billingHref, blockedBy }: SubmitCandidateFormProps) {
  const lang = useLang();
  const t = submissionRequestFormMessages(lang);
  const form = useForm<SubmitCandidateFormInput, undefined, SubmitCandidateFormOutput>({
    resolver: zodResolver(submitCandidateFormSchemaIn(lang)),
    defaultValues: { email: "", note: "" },
  });
  const [limitReached, setLimitReached] = useState<UsagePrompt | null>(null);
  const { control, formState, handleSubmit, reset } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notSent });
  const noteLength = characters(useWatch({ control, name: "note" }));

  function onValid(values: SubmitCandidateFormOutput) {
    setLimitReached(null);
    return submit(
      () => submitCandidate(slug, requirementId, values),
      (result) => {
        if (result.limitReached) setLimitReached(result.limitReached);
        const [first] = Object.keys(result.errors ?? {});
        if (first) form.setFocus(first as FieldPath<SubmitCandidateFormInput>);
        if (!result.sent) return;
        reset();
        toast({
          title: t.sent,
          description: result.sent.existing ? t.alreadyWaiting : undefined,
        });
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onValid)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField
        control={control}
        name="email"
        id={ids.email}
        type="email"
        autoComplete="off"
        label={t.emailLabel}
        description={t.emailHelp(CANDIDATE_EMAIL_MAX)}
      />
      <TextareaField
        control={control}
        name="note"
        id={ids.note}
        label={t.noteLabel}
        description={t.noteHelp(characterCount(noteLength, SUBMISSION_NOTE_MAX, lang))}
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
      <FormButton
        type="submit"
        className="w-auto justify-self-start"
        busy={formState.isSubmitting}
        disabled={blockedBy !== undefined}
        aria-describedby={blockedBy}
      >
        {formState.isSubmitting ? t.sending : t.send}
      </FormButton>
    </form>
  );
}

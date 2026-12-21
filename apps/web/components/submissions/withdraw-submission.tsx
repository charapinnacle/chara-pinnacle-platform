"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { withdrawSubmission } from "@/lib/actions/submissions";
import { submissionAnswerMessages } from "@/lib/i18n/messages/network/submission-answer";
import { useLang } from "@/lib/i18n/use-lang";

type WithdrawSubmissionProps = { submissionId: string; title: string };

// The candidate withdraws an approved submission at any stage (FR-O4 step Withdraw, AC9), after a confirmation: the
// employer loses access to the shared documents at once.
export function WithdrawSubmission({ submissionId, title }: WithdrawSubmissionProps) {
  const t = submissionAnswerMessages(useLang());
  const [open, setOpen] = useState(false);
  const withdraw = useActionCall(t.notWithdrawn);
  const close = () => setOpen(false);
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={() => setOpen(true)}>
        {t.withdrawSubmission}
      </FormButton>
      <ModalDialog open={open} onClose={close} title={t.withdrawTitle}>
        <p className="text-body leading-relaxed wrap-anywhere">{t.yourSubmission(title)}</p>
        <p className="text-body leading-relaxed">{t.withdrawEffect}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={withdraw.pending}
            onClick={() => withdraw.run(() => withdrawSubmission(submissionId), t.withdrawn, close)}
          >
            {withdraw.pending ? t.withdrawing : t.withdraw}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}

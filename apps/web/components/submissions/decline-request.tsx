"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { declineSubmission } from "@/lib/actions/submissions";
import { submissionAnswerMessages } from "@/lib/i18n/messages/network/submission-answer";
import { useLang } from "@/lib/i18n/use-lang";

type DeclineRequestProps = { submissionId: string; partnerName: string; title: string };

// The candidate declines the request (FR-O4 step Decline, AC7), after a confirmation: nothing reaches the employer and
// the partner reads "Declined by candidate".
export function DeclineRequest({ submissionId, partnerName, title }: DeclineRequestProps) {
  const t = submissionAnswerMessages(useLang());
  const [open, setOpen] = useState(false);
  const decline = useActionCall(t.notDeclined);
  const close = () => setOpen(false);
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={() => setOpen(true)}>
        {t.declineRequest}
      </FormButton>
      <ModalDialog open={open} onClose={close} title={t.declineTitle}>
        <p className="text-body leading-relaxed wrap-anywhere">{t.askedToSubmit(partnerName, title)}</p>
        <p className="text-body leading-relaxed">{t.declineEffect(partnerName)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={decline.pending}
            onClick={() => decline.run(() => declineSubmission(submissionId), t.declined, close)}
          >
            {decline.pending ? t.declining : t.decline}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}

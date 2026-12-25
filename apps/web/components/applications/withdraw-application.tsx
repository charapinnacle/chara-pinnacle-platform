"use client";

import { useState } from "react";
import { FormButton } from "@/components/forms/form-button";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { withdrawMyApplication } from "@/lib/actions/applications";
import { withdrawApplicationMessages } from "@/lib/i18n/messages/worker/withdraw-application";
import { useLang } from "@/lib/i18n/use-lang";

type WithdrawApplicationProps = { applicationId: string; jobTitle: string; employerName: string };

function WithdrawBody({ applicationId, jobTitle, employerName, onClose }: WithdrawApplicationProps & { onClose: () => void }) {
  const t = withdrawApplicationMessages(useLang());
  const withdraw = useActionCall(t.notWithdrawn);
  return (
    <>
      <p className="text-body leading-relaxed wrap-anywhere">{t.summary(jobTitle, employerName)}</p>
      <p className="text-body leading-relaxed">{t.consequence}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" className="w-full" onClick={onClose}>
          {t.cancel}
        </FormButton>
        <FormButton
          type="button"
          variant="destructive"
          busy={withdraw.pending}
          onClick={() => withdraw.run(() => withdrawMyApplication(applicationId), t.withdrawn, onClose)}
        >
          {withdraw.pending ? t.withdrawing : t.withdraw}
        </FormButton>
      </div>
    </>
  );
}

export function WithdrawApplication(props: WithdrawApplicationProps) {
  const t = withdrawApplicationMessages(useLang());
  const [open, setOpen] = useState(false);
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={() => setOpen(true)}>
        {t.button}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.dialogTitle}>
        <WithdrawBody {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

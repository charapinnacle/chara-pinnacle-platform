"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { withdrawInvitation } from "@/lib/actions/invitations";
import { withdrawInvitationMessages } from "@/lib/i18n/messages/network/invitation-withdraw";
import { useLang } from "@/lib/i18n/use-lang";

type WithdrawInvitationButtonProps = { slug: string; requirementId: string; invitationId: string; partnerName: string };

// Withdraw for one invitation that has no response yet (FR-O1 step Withdraw, AC10), after a confirmation: withdrawing
// tells the partner and cannot be undone, and the partner cannot be invited to this requirement again.
export function WithdrawInvitationButton({ slug, requirementId, invitationId, partnerName }: WithdrawInvitationButtonProps) {
  const t = withdrawInvitationMessages(useLang());
  const [open, setOpen] = useState(false);
  const { pending, run } = useActionCall(t.notWithdrawn);
  const close = () => setOpen(false);
  return (
    <>
      <FormButton type="button" variant="secondary" className="w-auto" onClick={() => setOpen(true)}>
        <span aria-hidden>{t.withdraw}</span>
        <span className="sr-only normal-case">{t.withdrawOf(partnerName)}</span>
      </FormButton>
      <ModalDialog open={open} onClose={close} title={t.title(partnerName)}>
        <p className="text-body leading-relaxed">{t.body(partnerName)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={pending}
            onClick={() => run(() => withdrawInvitation(slug, { requirementId, invitationId }), t.withdrawn(partnerName), close)}
          >
            {t.withdrawInvitation}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}

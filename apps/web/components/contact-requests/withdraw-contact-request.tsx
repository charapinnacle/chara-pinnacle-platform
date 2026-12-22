"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { withdrawContactRequest } from "@/lib/actions/contact-requests";
import { withdrawConfirmText } from "@/lib/contact-requests/presentation";
import { contactRequestFormsMessages } from "@/lib/i18n/messages/network/contact-requests-forms";
import { useLang } from "@/lib/i18n/use-lang";

type WithdrawProps = {
  slug: string;
  requestId: string;
  cardLabel: string;
  // When the organisation may send this worker a new request once this one is withdrawn; null: at once.
  againFrom: string | null;
};

// Withdraws a request that waits for the worker (NFR-U4), confirmed first since it cannot be undone. The worker is not
// told; the request still counts for the repeat period.
export function WithdrawContactRequest({ slug, requestId, cardLabel, againFrom }: WithdrawProps) {
  const [confirming, setConfirming] = useState(false);
  const lang = useLang();
  const text = contactRequestFormsMessages(lang);
  const t = text.withdraw;
  const { pending, run } = useActionCall(t.failure);
  return (
    <>
      <FormButton
        type="button"
        variant="secondary"
        className="w-auto"
        aria-label={t.buttonLabel(cardLabel)}
        onClick={() => setConfirming(true)}
      >
        {t.button}
      </FormButton>
      <ModalDialog open={confirming} onClose={() => setConfirming(false)} title={t.title}>
        <div className="grid gap-4">
          <p className="text-body leading-relaxed">{withdrawConfirmText(againFrom, lang)}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormButton type="button" variant="secondary" onClick={() => setConfirming(false)}>
              {text.cancel}
            </FormButton>
            <FormButton
              type="button"
              variant="destructive"
              busy={pending}
              onClick={() => {
                if (!pending) run(() => withdrawContactRequest(slug, requestId), t.withdrawn, () => setConfirming(false));
              }}
            >
              {t.button}
            </FormButton>
          </div>
        </div>
      </ModalDialog>
    </>
  );
}

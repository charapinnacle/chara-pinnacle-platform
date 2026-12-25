"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { respondToContactRequest } from "@/lib/actions/contact-requests";
import { contactRequestFormsMessages } from "@/lib/i18n/messages/network/contact-requests-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { isRedirectError } from "@/lib/redirect-error";
import type { ContactDecision } from "@/lib/validation/contact-request";

type AnswerProps = { requestId: string; organizationName: string };

// Accept or Decline of one request (FR-Q3 AC8, AC11; SOP step Decide). Accepting takes the worker to the new conversation;
// declining asks first, because the company then cannot ask again for 90 days. Both buttons name the company.
export function AnswerContactRequest({ requestId, organizationName }: AnswerProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const text = contactRequestFormsMessages(useLang());
  const t = text.answer;

  function answer(decision: ContactDecision) {
    startTransition(async () => {
      try {
        const result = await respondToContactRequest(requestId, decision);
        setConfirming(false);
        if (result.message) {
          toastError(decision === "accept" ? t.notAccepted : t.notDeclined, result.message);
          return;
        }
        toast({ title: decision === "accept" ? t.accepted(organizationName) : t.declined });
        if (result.conversationHref) router.push(result.conversationHref);
      } catch (error) {
        if (isRedirectError(error)) return;
        setConfirming(false);
        toastNetworkError(decision === "accept" ? t.notAccepted : t.notDeclined);
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-3">
      <FormButton
        type="button"
        className="w-auto"
        busy={pending && !confirming}
        aria-label={t.acceptLabel(organizationName)}
        onClick={() => {
          if (!pending) answer("accept");
        }}
      >
        {t.accept}
      </FormButton>
      <FormButton
        type="button"
        variant="secondary"
        className="w-auto"
        aria-label={t.declineLabel(organizationName)}
        onClick={() => setConfirming(true)}
      >
        {t.decline}
      </FormButton>
      <ModalDialog open={confirming} onClose={() => setConfirming(false)} title={t.declineTitle(organizationName)}>
        <div className="grid gap-4">
          <p className="text-body leading-relaxed">{t.declineBody(organizationName)}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormButton type="button" variant="secondary" onClick={() => setConfirming(false)}>
              {text.cancel}
            </FormButton>
            <FormButton
              type="button"
              variant="destructive"
              busy={pending}
              onClick={() => {
                if (!pending) answer("decline");
              }}
            >
              {t.declineRequest}
            </FormButton>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}

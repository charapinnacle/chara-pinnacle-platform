"use client";

import { useState, useTransition } from "react";
import { toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { orgTeamMessages } from "@/lib/i18n/messages/company/org-team";
import { useLang } from "@/lib/i18n/use-lang";
import { isRedirectError } from "@/lib/redirect-error";

// The action is a Server Action bound to the invitation: its emailed token, or its id when it is listed in the app.
export function AcceptInvitationButton({ accept: action }: { accept: () => Promise<{ message: string } | undefined> }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const t = orgTeamMessages(useLang());

  function accept() {
    setMessage(null);
    startTransition(async () => {
      try {
        const result = await action();
        if (result) {
          setMessage(result.message);
          toastError(t.couldNotAccept, result.message);
        }
      } catch (error) {
        if (isRedirectError(error)) return;
        toastNetworkError(t.couldNotAccept);
      }
    });
  }

  return (
    <div className="grid gap-4">
      {message ? (
        <Notice tone="error" role="alert">
          {message}
        </Notice>
      ) : null}
      <FormButton type="button" busy={pending} onClick={accept}>
        {pending ? t.accepting : t.acceptInvitation}
      </FormButton>
    </div>
  );
}

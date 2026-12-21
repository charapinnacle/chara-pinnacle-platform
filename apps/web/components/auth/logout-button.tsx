"use client";

import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { useLang } from "@/lib/i18n/use-lang";
import { useTransition } from "react";
import { toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { signOut } from "@/lib/actions/login";
import { clearRequirementDrafts } from "@/lib/requirements/draft-keys";
import { isRedirectError } from "@/lib/redirect-error";
import { cn } from "@/lib/utils";

export function LogoutButton({ className, next, label }: { className?: string; next?: string; label?: string }) {
  const t = navigationMessages(useLang());
  const [pending, startTransition] = useTransition();

  function logOut() {
    startTransition(async () => {
      clearRequirementDrafts();
      try {
        const result = await signOut(next);
        if (result) toastError(t.couldNotLogOut, result.message);
      } catch (error) {
        if (isRedirectError(error)) return;
        toastNetworkError(t.couldNotLogOut);
      }
    });
  }

  return (
    <FormButton type="button" variant="secondary" busy={pending} onClick={logOut} className={cn("min-w-38 px-4 text-small", className)}>
      {pending ? t.loggingOut : (label ?? t.logOut)}
    </FormButton>
  );
}

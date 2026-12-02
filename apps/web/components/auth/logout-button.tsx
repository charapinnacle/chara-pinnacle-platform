"use client";

import { useTransition } from "react";
import { toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { signOut } from "@/lib/actions/login";
import { clearRequirementDrafts } from "@/lib/requirements/draft-keys";
import { isRedirectError } from "@/lib/redirect-error";
import { cn } from "@/lib/utils";

export function LogoutButton({ className, next, label = "Log out" }: { className?: string; next?: string; label?: string }) {
  const [pending, startTransition] = useTransition();

  function logOut() {
    startTransition(async () => {
      clearRequirementDrafts();
      try {
        const result = await signOut(next);
        if (result) toastError("Could not log out", result.message);
      } catch (error) {
        if (isRedirectError(error)) return;
        toastNetworkError("Could not log out");
      }
    });
  }

  return (
    <FormButton type="button" variant="secondary" busy={pending} onClick={logOut} className={cn("min-w-38 px-4 text-small", className)}>
      {pending ? "Logging out..." : label}
    </FormButton>
  );
}

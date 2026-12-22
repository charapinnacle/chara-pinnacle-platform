"use client";

import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang } from "@/lib/i18n/use-lang";

// What a page shows when its data could not be read: a toast, a message that says nothing of the cause, and a retry; a
// page that is not a list also offers the way home.
export function LoadError({ title, retry, homeHref }: { title: string; retry: () => void; homeHref?: string }) {
  const t = siteMessages(useLang());
  useEffect(() => {
    toastNetworkError(title);
  }, [title]);

  return (
    <EmptyState icon={TriangleAlert} title={title} description={t.nothingChanged}>
      <FormButton type="button" variant="secondary" onClick={retry}>
        {t.tryAgain}
      </FormButton>
      {homeHref ? (
        <TextLink standalone href={homeHref}>
          {t.goToHome}
        </TextLink>
      ) : null}
    </EmptyState>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { responseDecisionMessages } from "@/lib/i18n/messages/network/response-decisions";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang } from "@/lib/i18n/use-lang";

// The eligibility panel when its read failed (FR-N2 AC12): a toast, the panel without Respond, and a retry that renders
// the page afresh.
export function EligibilityError() {
  const lang = useLang();
  const title = responseDecisionMessages(lang).eligibilityNotChecked;
  const site = siteMessages(lang);
  const router = useRouter();
  useEffect(() => {
    toastNetworkError(title);
  }, [title]);
  return (
    <Notice tone="warning" role="status">
      <p className="font-semibold">{title}</p>
      <p>{site.nothingChanged}</p>
      <FormButton type="button" variant="secondary" className="mt-3 w-auto" onClick={() => router.refresh()}>
        {site.tryAgain}
      </FormButton>
    </Notice>
  );
}

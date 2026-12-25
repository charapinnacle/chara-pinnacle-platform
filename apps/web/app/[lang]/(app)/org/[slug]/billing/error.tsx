"use client";

import { LoadError } from "@/components/feedback/load-error";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { useLang } from "@/lib/i18n/use-lang";

export default function BillingError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={billingFormsMessages(lang).loadError} retry={retry} />
    </div>
  );
}

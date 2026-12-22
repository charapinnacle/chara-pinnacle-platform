"use client";

import { LoadError } from "@/components/feedback/load-error";
import { contactRequestFormsMessages } from "@/lib/i18n/messages/network/contact-requests-forms";
import { useLang } from "@/lib/i18n/use-lang";

export default function OrganizationContactRequestsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full gap-section">
      <LoadError title={contactRequestFormsMessages(lang).loadErrors.organization} retry={retry} />
    </div>
  );
}

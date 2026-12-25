"use client";

import { LoadError } from "@/components/feedback/load-error";
import { jobOrderErrorMessages } from "@/lib/i18n/messages/network/job-order-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function RespondError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={jobOrderErrorMessages(useLang()).responseForm} retry={retry} />
    </div>
  );
}

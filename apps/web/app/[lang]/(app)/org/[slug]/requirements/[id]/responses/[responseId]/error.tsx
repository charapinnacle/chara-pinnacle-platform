"use client";

import { LoadError } from "@/components/feedback/load-error";
import { responseErrorMessages } from "@/lib/i18n/messages/network/response-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function RequirementResponseError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={responseErrorMessages(useLang()).response} retry={retry} />
    </div>
  );
}

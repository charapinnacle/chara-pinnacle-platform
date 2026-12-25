"use client";

import { LoadError } from "@/components/feedback/load-error";
import { insightsLoadErrorMessages } from "@/lib/i18n/messages/company/insights-load-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function CharaMatchError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full gap-section">
      <LoadError title={insightsLoadErrorMessages(useLang()).matches} retry={retry} />
    </div>
  );
}

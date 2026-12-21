"use client";

import { LoadError } from "@/components/feedback/load-error";
import { insightsLoadErrorMessages } from "@/lib/i18n/messages/company/insights-load-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function BoostError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={insightsLoadErrorMessages(useLang()).boosts} retry={retry} />
    </div>
  );
}

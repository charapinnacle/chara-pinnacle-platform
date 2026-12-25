"use client";

import { LoadError } from "@/components/feedback/load-error";
import { submissionErrorMessages } from "@/lib/i18n/messages/network/submission-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function PartnerSubmissionsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full gap-section">
      <LoadError title={submissionErrorMessages(lang).partnerCandidates} retry={retry} />
    </div>
  );
}

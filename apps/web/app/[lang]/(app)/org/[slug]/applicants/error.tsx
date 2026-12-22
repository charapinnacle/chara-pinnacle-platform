"use client";

import { LoadError } from "@/components/feedback/load-error";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { useLang } from "@/lib/i18n/use-lang";

export default function ApplicantsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={applicantsBoardMessages(useLang()).loadError} retry={retry} />
    </div>
  );
}

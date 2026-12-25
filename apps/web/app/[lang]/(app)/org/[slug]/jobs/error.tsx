"use client";

import { LoadError } from "@/components/feedback/load-error";
import { jobStatusMessages } from "@/lib/i18n/messages/company/jobs-status";
import { useLang } from "@/lib/i18n/use-lang";

export default function JobsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={jobStatusMessages(lang).listNotLoaded} retry={retry} />
    </div>
  );
}

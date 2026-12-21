"use client";

import { LoadError } from "@/components/feedback/load-error";
import { workerPageErrorMessages } from "@/lib/i18n/messages/worker/page-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function ApplicationsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="w-full max-w-3xl">
      <LoadError title={workerPageErrorMessages(lang).applications} retry={retry} />
    </div>
  );
}

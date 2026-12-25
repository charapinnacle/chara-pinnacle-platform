"use client";

import { LoadError } from "@/components/feedback/load-error";
import { findWorkersErrorMessages } from "@/lib/i18n/messages/network/find-workers-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function FindEmployersError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full gap-section">
      <LoadError title={findWorkersErrorMessages(lang).employers} retry={retry} />
    </div>
  );
}

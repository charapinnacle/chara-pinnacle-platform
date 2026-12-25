"use client";

import { LoadError } from "@/components/feedback/load-error";
import { savedPartnersMessages } from "@/lib/i18n/messages/network/saved-partners";
import { useLang } from "@/lib/i18n/use-lang";

export default function SavedPartnersError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="w-full">
      <LoadError title={savedPartnersMessages(lang).loadError} retry={retry} />
    </div>
  );
}

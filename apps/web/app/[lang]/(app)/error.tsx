"use client";

import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang } from "@/lib/i18n/use-lang";
import { LoadError } from "@/components/feedback/load-error";

export default function AppError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="w-full max-w-3xl">
      <LoadError title={siteMessages(lang).pageNotLoaded} retry={retry} homeHref={`/${lang}`} />
    </div>
  );
}

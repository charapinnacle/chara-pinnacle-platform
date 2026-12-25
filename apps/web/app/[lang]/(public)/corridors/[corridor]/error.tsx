"use client";

import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { corridorErrorMessages } from "@/lib/i18n/messages/public/corridors-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function CorridorError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={corridorErrorMessages(lang).corridorNotLoaded} retry={retry} homeHref={`/${lang}`} />
    </PageContainer>
  );
}

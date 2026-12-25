"use client";

import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang } from "@/lib/i18n/use-lang";
import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";

export default function PublicError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={siteMessages(lang).pageNotLoaded} retry={retry} />
    </PageContainer>
  );
}

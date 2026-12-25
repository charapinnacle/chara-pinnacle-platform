"use client";

import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { jobOrderErrorMessages } from "@/lib/i18n/messages/network/job-order-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function JobOrdersInfoError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={jobOrderErrorMessages(lang).page} retry={retry} homeHref={`/${lang}`} />
    </PageContainer>
  );
}

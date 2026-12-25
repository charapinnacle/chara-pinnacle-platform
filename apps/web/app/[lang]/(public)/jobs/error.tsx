"use client";

import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { jobErrorMessages } from "@/lib/i18n/messages/public/jobs-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function JobsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={jobErrorMessages(lang).vacanciesNotLoaded} retry={retry} />
    </PageContainer>
  );
}

"use client";

import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { partnersLoadErrorMessages } from "@/lib/i18n/messages/public/partners-load-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function RecruitmentPartnersError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={partnersLoadErrorMessages(lang).recruitment} retry={retry} />
    </PageContainer>
  );
}

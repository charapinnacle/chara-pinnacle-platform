"use client";

import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { companyErrorMessages } from "@/lib/i18n/messages/public/companies-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function FindCompaniesError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <PageContainer layout="page" className="max-w-3xl">
      <LoadError title={companyErrorMessages(lang).pageNotLoaded} retry={retry} homeHref={`/${lang}`} />
    </PageContainer>
  );
}

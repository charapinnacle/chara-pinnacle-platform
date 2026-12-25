import type { Metadata } from "next";
import { Suspense } from "react";
import { IndustryList } from "@/components/admin/industry-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/industries">): Promise<Metadata> {
  const { lang } = await params;
  return { title: referenceDataMessages(lang).industries.title, robots: { index: false } };
}

// The industries companies, vacancies and candidates choose from. Every change is recorded in the audit log.
export default async function IndustriesPage({ params }: PageProps<"/[lang]/admin/industries">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const t = referenceDataMessages(lang).industries;

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <Suspense fallback={<LoadingSkeleton rows={8} />}>
        <IndustryList lang={lang} />
      </Suspense>
    </div>
  );
}

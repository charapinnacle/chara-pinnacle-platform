import type { Metadata } from "next";
import { Suspense } from "react";
import { IndustryList } from "@/components/admin/industry-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";

export const metadata: Metadata = { title: "Industries", robots: { index: false } };

// The industries companies, vacancies and candidates choose from. Every change is recorded in the audit log.
export default async function IndustriesPage({ params }: PageProps<"/[lang]/admin/industries">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);

  return (
    <div className="grid gap-page">
      <PageHeader title="Industries">
        <p className="text-body text-muted-foreground">
          The industries companies, vacancies and candidates choose from. A change shows in every industry list at once and is recorded in
          the audit log.
        </p>
      </PageHeader>
      <Suspense fallback={<LoadingSkeleton rows={8} />}>
        <IndustryList />
      </Suspense>
    </div>
  );
}

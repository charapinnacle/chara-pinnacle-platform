import type { Metadata } from "next";
import { Suspense } from "react";
import { RetentionList } from "@/components/admin/retention-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { retentionMessages } from "@/lib/i18n/messages/admin/retention";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/retention">): Promise<Metadata> {
  const { lang } = await params;
  return { title: adminMessages(lang).nav.retention, robots: { index: false } };
}

// How long each kind of personal data is kept before the daily retention run deletes it (FR-S3 AC10, NFR-O5). Every
// change needs a reason and is recorded with the period before and after.
export default async function RetentionPage({ params }: PageProps<"/[lang]/admin/retention">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);

  return (
    <div className="grid gap-page">
      <PageHeader title={adminMessages(lang).nav.retention}>
        <p className="text-body text-muted-foreground">{retentionMessages(lang).intro}</p>
      </PageHeader>
      <Suspense fallback={<LoadingSkeleton rows={8} />}>
        <RetentionList lang={lang} />
      </Suspense>
    </div>
  );
}

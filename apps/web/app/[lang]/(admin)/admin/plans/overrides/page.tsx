import type { Metadata } from "next";
import { Suspense } from "react";
import { OverrideList } from "@/components/admin/override-list";
import { PlanEditorTabs } from "@/components/admin/plan-editor-tabs";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/plans/overrides">): Promise<Metadata> {
  const { lang } = await params;
  return { title: planPageMessages(lang).overridesTitle, robots: { index: false } };
}

// Individual limits of Enterprise organisations with an expiry date (FR-R2 AC5, AC11).
export default async function OverridesPage({ params }: PageProps<"/[lang]/admin/plans/overrides">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const t = planPageMessages(lang);

  return (
    <div className="grid gap-page">
      <PageHeader title={t.overridesTitle}>
        <p className="text-body text-muted-foreground">{t.overridesIntro}</p>
      </PageHeader>
      <PlanEditorTabs lang={lang} />
      <Suspense fallback={<LoadingSkeleton rows={4} />}>
        <OverrideList lang={lang} />
      </Suspense>
    </div>
  );
}

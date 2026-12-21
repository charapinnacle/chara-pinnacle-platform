import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanEditorTabs } from "@/components/admin/plan-editor-tabs";
import { PlanList } from "@/components/admin/plan-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/plans">): Promise<Metadata> {
  const { lang } = await params;
  return { title: adminMessages(lang).nav.plans, robots: { index: false } };
}

// The plan editor (FR-R2 AC1, AC10): a Platform Administrator at aal2 changes names, visibility, trial length, limits and
// features with a reason. The pages are rendered per request, so pricing and billing pages show a change at the next
// request (AC12). A price change creates a new price at the payment provider for new subscriptions (AC8, AC9).
export default async function PlansPage({ params }: PageProps<"/[lang]/admin/plans">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);

  return (
    <div className="grid gap-page">
      <PageHeader title={adminMessages(lang).nav.plans}>
        <p className="text-body text-muted-foreground">{planPageMessages(lang).plansIntro}</p>
      </PageHeader>
      <PlanEditorTabs lang={lang} />
      <Suspense fallback={<LoadingSkeleton rows={6} />}>
        <PlanList lang={lang} />
      </Suspense>
    </div>
  );
}

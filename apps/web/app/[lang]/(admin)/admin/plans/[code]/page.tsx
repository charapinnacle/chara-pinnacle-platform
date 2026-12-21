import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlanEditorTabs } from "@/components/admin/plan-editor-tabs";
import { PlanHistory } from "@/components/admin/plan-history";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { listEditorPlans } from "@/lib/dal/plan-editor";
import { requirePlatformRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { rich } from "@/lib/i18n/rich";
import { adminPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/plans/[code]">): Promise<Metadata> {
  const { lang } = await params;
  return { title: planPageMessages(lang).historyTitle, robots: { index: false } };
}

// The change history of one plan (FR-R2 AC11). No customer, subscription or payment data is read.
export default async function PlanHistoryPage({ params }: PageProps<"/[lang]/admin/plans/[code]">) {
  const { lang, code } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const plan = (await listEditorPlans(asLocale(lang))).find((row) => row.code === code);
  if (!plan) notFound();
  const t = planPageMessages(lang);

  return (
    <div className="grid gap-page">
      <PageHeader
        title={t.historyOf(plan.name)}
        breadcrumb={<Breadcrumbs items={[{ label: adminMessages(lang).nav.plans, href: adminPath(lang, "plans") }, { label: plan.code }]} />}
      >
        <p className="text-body text-muted-foreground break-words">
          {rich(t.historyIntro(plan.code), { code: (chunk) => <span dir="ltr">{chunk}</span> })}
        </p>
      </PageHeader>
      <PlanEditorTabs lang={lang} />
      <Suspense fallback={<LoadingSkeleton rows={4} />}>
        <PlanHistory code={plan.code} lang={lang} />
      </Suspense>
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { DirectHiringRuleHistory } from "@/components/admin/direct-hiring-rule-history";
import { DirectHiringRuleList } from "@/components/admin/direct-hiring-rule-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { directHiringRulesMessages } from "@/lib/i18n/messages/admin/direct-hiring-rules";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/direct-hiring-rules">): Promise<Metadata> {
  const { lang } = await params;
  return { title: directHiringRulesMessages(lang).title, robots: { index: false } };
}

// The direct-hiring rules by country (FR-Q5 AC10, NFR-O5). Every change needs a legal opinion reference and a reason and
// is recorded with the values before and after.
export default async function DirectHiringRulesPage({ params }: PageProps<"/[lang]/admin/direct-hiring-rules">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const t = directHiringRulesMessages(lang);

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <Suspense fallback={<LoadingSkeleton rows={4} />}>
        <DirectHiringRuleList lang={lang} />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton rows={4} />}>
        <DirectHiringRuleHistory lang={lang} />
      </Suspense>
    </div>
  );
}

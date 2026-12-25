import type { Metadata } from "next";
import { AuditSearch } from "@/components/admin/audit-search";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { auditMessages } from "@/lib/i18n/messages/admin/audit";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/audit">): Promise<Metadata> {
  return { title: auditMessages((await params).lang).title, robots: { index: false } };
}

export default async function AuditPage({ params }: PageProps<"/[lang]/admin/audit">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const t = auditMessages(lang);
  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <AuditSearch lang={lang} />
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { GrantRoleDialog } from "@/components/admin/grant-role-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { StaffList } from "@/components/admin/staff-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { requirePlatformRole } from "@/lib/dal/session";
import { staffMessages } from "@/lib/i18n/messages/admin/staff";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/staff">): Promise<Metadata> {
  const { lang } = await params;
  return { title: staffMessages(lang).title, robots: { index: false } };
}

export default async function StaffPage({ params, searchParams }: PageProps<"/[lang]/admin/staff">) {
  const [{ lang }, { after }] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["admin"]);
  const t = staffMessages(lang);
  const cursor = typeof after === "string" && /^\d{1,15}$/.test(after) ? Number(after) : null;
  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <div>
        <GrantRoleDialog />
      </div>
      <Suspense key={cursor ?? "first"} fallback={<LoadingSkeleton rows={4} />}>
        <StaffList lang={lang} after={cursor} />
      </Suspense>
    </div>
  );
}

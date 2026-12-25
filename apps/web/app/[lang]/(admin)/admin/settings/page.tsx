import type { Metadata } from "next";
import { Suspense } from "react";
import { SettingsList } from "@/components/admin/settings-list";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { settingMessages } from "@/lib/i18n/messages/admin/settings";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/settings">): Promise<Metadata> {
  const { lang } = await params;
  return { title: adminMessages(lang).nav.settings, robots: { index: false } };
}

// The allow-listed platform settings and the release switches (FR-R2 AC7, NFR-O5). Every change needs a reason and is
// recorded with the value before and after.
export default async function SettingsPage({ params }: PageProps<"/[lang]/admin/settings">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);

  return (
    <div className="grid gap-page">
      <PageHeader title={adminMessages(lang).nav.settings}>
        <p className="text-body text-muted-foreground">{settingMessages(lang).intro}</p>
      </PageHeader>
      <Suspense fallback={<LoadingSkeleton rows={6} />}>
        <SettingsList lang={lang} />
      </Suspense>
    </div>
  );
}

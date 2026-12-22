import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { DataExportPanel } from "@/components/settings/data-export";
import { listMyDataExports } from "@/lib/dal/data-export";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { dataExportMessages } from "@/lib/i18n/messages/worker/data-export";
import { homePath, settingsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/settings/data-export">): Promise<Metadata> {
  return { title: dataExportMessages((await params).lang).title, robots: { index: false } };
}

// A copy of the user's own data (FR-S3 AC8, GDPR Art. 15 and 20), for every signed-in account. A user who still has to
// accept a new version of the terms can ask all the same. Only while release_data_export is on.
export default async function DataExportPage({ params }: PageProps<"/[lang]/settings/data-export">) {
  const { lang } = await params;
  const user = await requireUser(lang, { consentGate: false });
  if (!(await isReleased("release_data_export"))) notFound();
  const data = await listMyDataExports();
  const t = dataExportMessages(lang);
  const nav = navigationMessages(lang).app;

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <PageHeader
        title={t.title}
        breadcrumb={
          <Breadcrumbs
            items={[{ label: nav.dashboard, href: homePath(lang, user.accountKind) }, { label: nav.settings, href: settingsPath(lang) }, { label: t.title }]}
          />
        }
      />
      <Section id="data-export" title={t.sectionTitle} description={t.sectionDescription}>
        <DataExportPanel {...data} />
      </Section>
    </div>
  );
}

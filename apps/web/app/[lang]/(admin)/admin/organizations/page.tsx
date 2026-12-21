import type { Metadata } from "next";
import { OrganizationSearch } from "@/components/admin/organization-search";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { organizationsMessages } from "@/lib/i18n/messages/admin/organizations";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/organizations">): Promise<Metadata> {
  return { title: organizationsMessages((await params).lang).title, robots: { index: false } };
}

export default async function OrganizationsPage({ params }: PageProps<"/[lang]/admin/organizations">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin", "trust_safety"]);
  return (
    <div className="grid gap-page">
      <PageHeader title={organizationsMessages(lang).title} />
      <OrganizationSearch lang={lang} />
    </div>
  );
}

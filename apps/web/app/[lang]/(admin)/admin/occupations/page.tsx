import type { Metadata } from "next";
import { OccupationList } from "@/components/admin/occupation-list";
import { PageHeader } from "@/components/layout/page-header";
import { listOccupationsForAdmin } from "@/lib/dal/admin-occupations";
import { requirePlatformRole } from "@/lib/dal/session";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/occupations">): Promise<Metadata> {
  const { lang } = await params;
  return { title: referenceDataMessages(lang).occupations.title, robots: { index: false } };
}

// The ISCO-08 occupations candidates, vacancies and partners choose from. Every change is recorded in the audit log.
export default async function OccupationsPage({ params }: PageProps<"/[lang]/admin/occupations">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const occupations = await listOccupationsForAdmin();
  const t = referenceDataMessages(lang).occupations;

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <OccupationList occupations={occupations} />
    </div>
  );
}

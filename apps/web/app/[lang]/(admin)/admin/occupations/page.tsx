import type { Metadata } from "next";
import { OccupationList } from "@/components/admin/occupation-list";
import { PageHeader } from "@/components/layout/page-header";
import { listOccupationsForAdmin } from "@/lib/dal/admin-occupations";
import { requirePlatformRole } from "@/lib/dal/session";

export const metadata: Metadata = { title: "Occupations", robots: { index: false } };

// The ISCO-08 occupations candidates, vacancies and partners choose from. Every change is recorded in the audit log.
export default async function OccupationsPage({ params }: PageProps<"/[lang]/admin/occupations">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["admin"]);
  const occupations = await listOccupationsForAdmin();

  return (
    <div className="grid gap-page">
      <PageHeader title="Occupations">
        <p className="text-body text-muted-foreground">
          The occupations candidates, vacancies and partners choose from, one for each ISCO-08 group. To make a job title people type
          find its occupation, add it as a search word. A change shows in every occupation list at once and is recorded in the audit log.
        </p>
      </PageHeader>
      <OccupationList occupations={occupations} />
    </div>
  );
}

import type { Metadata } from "next";
import { Flag } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { MyReportsList } from "@/components/reports/my-reports-list";
import { requireUser } from "@/lib/dal/session";
import { listMyReports } from "@/lib/dal/reports";
import { reportMessages } from "@/lib/i18n/messages/reports/report";
import { complaintPath, myReportsPath } from "@/lib/routes";
import { reportCursorSchema } from "@/lib/validation/report";

export async function generateMetadata({ params }: PageProps<"/[lang]/reports">): Promise<Metadata> {
  return { title: reportMessages((await params).lang).mine.title, robots: { index: false } };
}

// The reports the signed-in user made, newest first, each with its status and, once closed, the outcome and the note of
// Trust & Safety. A report is read by its reporter only.
export default async function MyReportsPage({ params, searchParams }: PageProps<"/[lang]/reports">) {
  const [{ lang }, { afterAt, afterId }] = await Promise.all([params, searchParams]);
  await requireUser(lang);
  const cursor = reportCursorSchema.safeParse({ at: afterAt, id: afterId });
  const { reports, next } = await listMyReports(cursor.success ? cursor.data : null);
  const t = reportMessages(lang).mine;

  return (
    <div className="grid w-full gap-section">
      <PageHeader title={t.title} description={t.description}>
        <TextLink standalone href={complaintPath(lang)}>
          {t.makeComplaint}
        </TextLink>
      </PageHeader>
      {reports.length === 0 ? (
        <EmptyState icon={Flag} title={t.emptyTitle} description={t.emptyDescription}>
          <TextLink href={`/${lang}/trust-safety`}>{t.goToTrustSafety}</TextLink>
        </EmptyState>
      ) : (
        <MyReportsList lang={lang} reports={reports} />
      )}
      {next ? (
        <TextLink standalone href={myReportsPath(lang, next)}>
          {t.showOlder}
        </TextLink>
      ) : null}
    </div>
  );
}

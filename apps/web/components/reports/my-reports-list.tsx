import { StatusBadge } from "@/components/feedback/status-badge";
import { Card } from "@/components/layout/card";
import type { MyReport } from "@/lib/dal/reports";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { reportMessages } from "@/lib/i18n/messages/reports/report";
import { reportStatusTones, reportTargetLabels } from "@/lib/validation/report";

// Each report with its status in words; a closed one also says what was decided and the note of Trust & Safety. The
// database names a target without a title by its English kind, which is shown here in the page's language.
export function MyReportsList({ lang: raw, reports }: { lang: string; reports: readonly MyReport[] }) {
  const lang = asLocale(raw);
  const t = reportMessages(lang);
  return (
    <ul aria-label={t.mine.listLabel} className="grid gap-3">
      {reports.map((report) => (
        <Card as="li" key={report.id} padding="lg" className="gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono font-medium">{report.reference}</p>
            <StatusBadge status={reportStatusTones[report.status]}>{t.statuses[report.status]}</StatusBadge>
          </div>
          <p className="wrap-anywhere">
            {report.targetLabel === reportTargetLabels[report.targetType] ? (
              t.targets[report.targetType]
            ) : (
              <>
                <span className="text-muted-foreground">{t.targets[report.targetType]}: </span>
                {report.targetLabel}
              </>
            )}
          </p>
          <p className="text-small text-muted-foreground">
            {t.categories[report.category]} · {t.mine.sent} <time dateTime={report.createdAt}>{formatDate(report.createdAt, lang)}</time>
          </p>
          {report.resolutionNote ? (
            <div className="grid gap-0.5 border-t pt-2">
              <p className="text-small text-muted-foreground">
                {report.handledAt ? t.mine.noteFromOn(formatDate(report.handledAt, lang)) : t.mine.noteFrom}
              </p>
              <p className="wrap-anywhere whitespace-pre-line">{report.resolutionNote}</p>
            </div>
          ) : null}
        </Card>
      ))}
    </ul>
  );
}

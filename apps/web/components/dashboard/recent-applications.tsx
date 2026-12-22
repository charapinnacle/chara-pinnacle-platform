import Link from "next/link";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { applicationStatusLabel, applicationStatusTones } from "@/lib/applications/presentation";
import type { MyApplication } from "@/lib/dal/applications";
import { formatRelative, formatShortDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardWorkerMessages } from "@/lib/i18n/messages/company/dashboard-worker";
import { applicationPath, applicationsPath } from "@/lib/routes";

type RecentApplicationsProps = { lang: Locale; applications: readonly MyApplication[]; now: Date };

// The three applications with the latest change, each row leading to the journey tracker of that application (FR-D3).
export function RecentApplications({ lang, applications, now }: RecentApplicationsProps) {
  const t = dashboardWorkerMessages(lang);
  return (
    <Card as="section" aria-labelledby="recent-heading" padding="lg" elevated className="content-start gap-2">
      <h2 id="recent-heading" className="pb-2 text-h2">
        {t.applications}
      </h2>
      <ul className="animate-stagger -mx-2 grid">
        {applications.map((application) => (
          <li key={application.id} className="border-t first:border-t-0">
            <Link
              href={applicationPath(lang, application.id)}
              className="flex min-h-16 items-center gap-4 rounded-lg px-2 py-3 transition-colors duration-150 hover:bg-secondary"
            >
              <span className="grid min-w-0 flex-1 gap-0.5">
                <span className="truncate font-medium">{application.jobTitle}</span>
                <span className="truncate text-small text-muted-foreground">{application.employerName}</span>
              </span>
              <span className="grid justify-items-end gap-1">
                <StatusBadge status={applicationStatusTones[application.status]}>{applicationStatusLabel(application.status, lang)}</StatusBadge>
                <time dateTime={application.lastEventAt} title={formatShortDate(application.lastEventAt, lang)} className="text-caption text-muted-foreground">
                  {t.updated(formatRelative(application.lastEventAt, now, lang))}
                </time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <TextLink standalone href={applicationsPath(lang)} className="text-small">
        {t.viewAllApplications}
      </TextLink>
    </Card>
  );
}

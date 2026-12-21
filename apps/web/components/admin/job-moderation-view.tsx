import { notFound } from "next/navigation";
import { DetailList } from "@/components/layout/detail-list";
import { JobModerationBadge } from "@/components/admin/job-moderation-badge";
import { ModerateJobDialog } from "@/components/admin/moderate-job-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { TextLink } from "@/components/forms/text-link";
import { Section } from "@/components/layout/section";
import { getModerationJob } from "@/lib/dal/admin-jobs";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { vacancyModerationMessages } from "@/lib/i18n/messages/admin/vacancy-moderation";
import { adminPath } from "@/lib/routes";

export async function JobModerationView({ lang, id }: { lang: string; id: string }) {
  const job = await getModerationJob(id);
  if (!job) notFound();
  const t = vacancyModerationMessages(lang);
  const locale = asLocale(lang);

  return (
    <div className="grid gap-page">
      <PageHeader title={job.title}>
        <TextLink standalone href={adminPath(lang, "moderation")}>
          {t.backToSearch}
        </TextLink>
      </PageHeader>
      <Section id="vacancy" title={t.vacancy} description={t.vacancyNote}>
        <DetailList
          items={[
            {
              label: t.details.organisation,
              value: <TextLink href={adminPath(lang, `organizations/${job.organizationId}`)}>{job.organizationName}</TextLink>,
            },
            { label: t.details.vacancyId, value: <span dir="ltr">{job.id}</span> },
            { label: t.details.status, value: t.statuses[job.status] },
            { label: t.details.visibility, value: <JobModerationBadge state={job.moderationState} lang={lang} /> },
            { label: t.details.place, value: `${job.city}, ${job.countryCode}` },
            { label: t.details.created, value: formatDateTime(job.createdAt, locale) },
            { label: t.details.description, value: <p className="whitespace-pre-line">{job.description}</p> },
          ]}
        />
      </Section>
      <Section id="history" title={t.history} description={t.historyNote}>
        {job.history.length === 0 ? (
          <p className="text-body">{t.neverHidden}</p>
        ) : (
          <ResultsTable caption={t.historyCaption} columns={t.historyColumns}>
            {job.history.map((entry) => (
              <tr key={`${entry.at}-${entry.action}`}>
                <td className={cell}>{formatDateTime(entry.at, locale)}</td>
                <td className={cell}>{t.historyActions[entry.action]}</td>
                <td className={`${cell} break-words`}>{entry.reasons}</td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </Section>
      {job.moderationState === "org_suspended" ? (
        <Section id="decision" title={t.hiddenWithSuspension}>
          <p className="text-body">{t.suspendedNote}</p>
        </Section>
      ) : (
        <Section
          id="decision"
          title={job.moderationState === "hidden" ? t.dialog.unhide.open : t.dialog.hide.open}
          description={job.moderationState === "hidden" ? t.unhideNote : t.hideNote}
        >
          <ModerateJobDialog
            id={job.id}
            title={job.title}
            organizationName={job.organizationName}
            action={job.moderationState === "hidden" ? "unhide" : "hide"}
          />
        </Section>
      )}
    </div>
  );
}

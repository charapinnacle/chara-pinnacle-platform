import { UserRoundCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { SubmissionStatusBadge } from "@/components/submissions/submission-status";
import { requireCandidate } from "@/lib/dal/session";
import { listMySubmissionRequests, listMySubmissions } from "@/lib/dal/submissions";
import { isReleased } from "@/lib/dal/release";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { submissionCandidateMessages } from "@/lib/i18n/messages/network/submission-candidate";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { workforceCommitmentMessages } from "@/lib/i18n/messages/network/workforce-commitment";
import { rich } from "@/lib/i18n/rich";
import { submissionPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/submissions">): Promise<Metadata> {
  return { title: submissionCandidateMessages(asLocale((await params).lang)).title, robots: { index: false } };
}

// The candidate's submission requests and submissions (FR-O4 steps Invite, Approve, Withdraw; AC5, AC9, AC10; NFR-U4),
// while candidate submissions are released: the requests waiting for an answer first, with the date they expire, then
// the answered ones with their status. Reading the requests links those sent to the candidate's confirmed address before
// the account existed. The page says that workers never pay and where a fee demand is reported (FR-J3 step Show and
// Report, release 2b): from the request of the company that asked.
export default async function SubmissionsPage({ params }: PageProps<"/[lang]/submissions">) {
  const lang = asLocale((await params).lang);
  const t = submissionCandidateMessages(lang);
  const labels = submissionLabels(lang);
  const dated = (text: (date: string) => string, iso: string) =>
    rich(text(formatDate(iso, lang)), { time: (chunk) => <time dateTime={iso}>{chunk}</time> });
  if (!(await isReleased("release_candidate_submissions"))) notFound();
  await requireCandidate(lang);
  const [requests, submissions] = await Promise.all([listMySubmissionRequests(), listMySubmissions()]);

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={t.description}
      />
      <Notice tone="info">
        <p>
          {workforceCommitmentMessages(lang).workersNeverPay}. {t.feeDemandHint}
        </p>
      </Notice>
      {requests.length === 0 && submissions.length === 0 ? (
        <div role="status">
          <EmptyState
            icon={UserRoundCheck}
            title={t.emptyTitle}
            description={t.emptyDescription}
          />
        </div>
      ) : (
        <>
          <section aria-labelledby="requests-heading" className="grid gap-3">
            <h2 id="requests-heading" className="text-h2">
              {t.waitingHeading}
            </h2>
            {requests.length === 0 ? (
              <p className="text-body text-muted-foreground">{t.noneWaiting}</p>
            ) : (
              <ul className="grid gap-3">
                {requests.map((request) => (
                  <Card as="li" key={request.id} padding="lg" className="gap-2">
                    <h3 className="text-h3">
                      <TextLink href={submissionPath(lang, request.id)} className="wrap-anywhere">
                        {request.title}
                      </TextLink>
                    </h3>
                    <p className="text-body wrap-anywhere">
                      {t.from(request.partnerName, request.employerName ? `${request.employerName}, ${request.countryName}` : request.countryName)}
                    </p>
                    <p className="text-small text-muted-foreground">
                      {dated(labels.dates.received, request.createdAt)} · {dated(labels.dates.answerBy, request.expiresAt)}
                    </p>
                  </Card>
                ))}
              </ul>
            )}
          </section>
          {submissions.length > 0 ? (
            <section aria-labelledby="answered-heading" className="grid gap-3">
              <h2 id="answered-heading" className="text-h2">
                {t.answeredHeading}
              </h2>
              <ul className="grid gap-3">
                {submissions.map((submission) => (
                  <Card as="li" key={submission.id} padding="lg" className="gap-2">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 className="text-h3 min-w-0">
                        <TextLink href={submissionPath(lang, submission.id)} className="wrap-anywhere">
                          {submission.title}
                        </TextLink>
                      </h3>
                      <SubmissionStatusBadge lang={lang} status={submission.status} view="candidate" closed={submission.submissionsClosed} />
                    </div>
                    <p className="text-body wrap-anywhere">
                      {t.from(
                        submission.partnerName,
                        submission.employerName ? `${submission.employerName}, ${submission.countryName}` : submission.countryName,
                      )}
                    </p>
                  </Card>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}

import { UserRoundPlus } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { SubmissionStatusBadge } from "@/components/submissions/submission-status";
import { listPartnerSubmissions } from "@/lib/dal/submissions";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { submissionPartnerMessages } from "@/lib/i18n/messages/network/submission-partner";
import { rich } from "@/lib/i18n/rich";
import { appealPath, appealsPath, partnerSubmissionsPath, requirementSubmissionsPath, responsesPath } from "@/lib/routes";

type PartnerSubmissionListProps = {
  lang: Locale;
  slug: string;
  organizationId: string;
  // One requirement's candidates, or every requirement's with the requirement named on each row.
  requirementId: string | null;
  cursor: string | null;
  // Whether the employer has opened submissions to the partner; the page then offers Submit a candidate itself.
  canSubmit?: boolean;
};

// One page of the candidates the partner asked to submit, newest first (FR-O4 AC12, NFR-U4): the address entered until
// the candidate approves and the candidate's name after it, the status in words with what it means, and the dates, with
// each stage the employer moved the candidate to and when (FR-O5 AC10), never the employer's notes or reasons. A
// submission hidden by moderation says so and leads to the decision and its appeal (FR-S1 AC12, V57).
export async function PartnerSubmissionList({ lang, slug, organizationId, requirementId, cursor, canSubmit }: PartnerSubmissionListProps) {
  const { submissions, nextCursor, cursorIgnored } = await listPartnerSubmissions(organizationId, requirementId, cursor);
  const t = submissionPartnerMessages(lang);
  const labels = submissionLabels(lang);
  const dated = (text: (date: string) => string, iso: string) =>
    rich(text(formatDate(iso, lang)), { time: (chunk) => <time dateTime={iso}>{chunk}</time> });
  const pagePath = (next?: string) =>
    requirementId ? requirementSubmissionsPath(lang, slug, requirementId, next) : partnerSubmissionsPath(lang, slug, next);
  if (submissions.length === 0) {
    return (
      <div role="status">
        <EmptyState
          icon={UserRoundPlus}
          title={t.emptyTitle}
          description={canSubmit ? t.emptyCanSubmit : t.emptyCannotSubmit}
        >
          {requirementId ? null : (
            <TextLink standalone href={responsesPath(lang, slug)}>
              {t.seeResponses}
            </TextLink>
          )}
        </EmptyState>
      </div>
    );
  }
  return (
    <div className="grid gap-4">
      {cursorIgnored ? (
        <Notice tone="info" role="status">
          {t.cursorIgnored}
        </Notice>
      ) : null}
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {nextCursor !== null ? t.newest(submissions.length) : t.count(submissions.length)}
      </p>
      <ul className="divide-y border-y" aria-label={t.candidates}>
        {submissions.map((submission) => (
          <li key={submission.id} className="grid gap-2 py-5">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h2 className="text-h3 min-w-0 break-words">{submission.candidateName ?? (submission.invitedEmail ? <span dir="ltr">{submission.invitedEmail}</span> : labels.candidateFallback)}</h2>
              <SubmissionStatusBadge lang={lang} status={submission.status} view="partner" closed={submission.submissionsClosed} />
            </div>
            {requirementId ? null : (
              <p className="text-body break-words">
                <TextLink href={requirementSubmissionsPath(lang, slug, submission.requirementId)}>{submission.title}</TextLink>
              </p>
            )}
            {submission.hidden ? (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body">
                <StatusBadge status="danger">{t.hidden}</StatusBadge>
                <span>{t.hiddenEffect}</span>
                <TextLink href={submission.hidden.decisionId ? appealPath(lang, submission.hidden.decisionId) : appealsPath(lang)}>
                  {t.seeReasons}
                </TextLink>
              </p>
            ) : null}
            <p className="max-w-[65ch] text-body leading-relaxed">{submission.submissionsClosed ? t.closedNextStep : t.nextSteps[submission.status]}</p>
            {submission.note ? <p className="text-small break-words whitespace-pre-line text-muted-foreground">{t.yourNote(submission.note)}</p> : null}
            <p className="text-small text-muted-foreground">
              {dated(labels.dates.requestSent, submission.createdAt)}
              {submission.approvedAt ? (
                <> · {dated(labels.dates.approved, submission.approvedAt)}</>
              ) : submission.decidedAt ? (
                <>
                  {" · "}
                  {dated(
                    submission.submissionsClosed ? labels.dates.closed : submission.status === "expired" ? labels.dates.expired : labels.dates.answered,
                    submission.decidedAt,
                  )}
                </>
              ) : null}
              {submission.withdrawnAt ? <> · {dated(labels.dates.withdrawn, submission.withdrawnAt)}</> : null}
              {submission.stageChangedAt ? <> · {dated(labels.dates.lastChange, submission.stageChangedAt)}</> : null}
            </p>
            {submission.stages.length > 1 ? (
              <ol aria-label={submission.candidateName ? t.stagesOf(submission.candidateName) : t.stagesOfCandidate} className="flex flex-wrap gap-x-4 gap-y-1 text-small">
                {submission.stages.map((stage) => (
                  <li key={`${stage.status}-${stage.at}`}>
                    {labels.partner[stage.status]} <time dateTime={stage.at}>{formatDate(stage.at, lang)}</time>
                  </li>
                ))}
              </ol>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {nextCursor ? (
          <TextLink standalone href={pagePath(nextCursor)}>
            {t.showMore}
          </TextLink>
        ) : null}
        {cursor ? (
          <TextLink standalone href={pagePath()}>
            {t.firstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}

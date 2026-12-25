import { StatusBadge } from "@/components/feedback/status-badge";
import type { Locale } from "@/lib/i18n/locale";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { submissionTones, type SubmissionStatus } from "@/lib/submissions/presentation";

// The status of a submission in words, as the candidate or the partner reads it (NFR-U4); a request closed with the
// partner's permission (its response declined or withdrawn, or submissions closed by the employer) reads Closed rather
// than Expired.
export function SubmissionStatusBadge({
  lang,
  status,
  view,
  closed = false,
}: {
  lang: Locale;
  status: SubmissionStatus;
  view: "candidate" | "partner";
  closed?: boolean;
}) {
  const t = submissionLabels(lang);
  return <StatusBadge status={submissionTones[status]}>{closed ? t.closed : t[view][status]}</StatusBadge>;
}

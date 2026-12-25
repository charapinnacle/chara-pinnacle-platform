import { StatusBadge } from "@/components/feedback/status-badge";
import type { Locale } from "@/lib/i18n/locale";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import { invitationTones, type InvitationStatus } from "@/lib/invitations/presentation";

// The status of an invitation in words, as the employer or the invited partner reads it.
export function InvitationStatusBadge({ status, view, lang }: { status: InvitationStatus; view: "employer" | "partner"; lang: Locale }) {
  return <StatusBadge status={invitationTones[status]}>{invitationStatusMessages(lang)[view][status]}</StatusBadge>;
}

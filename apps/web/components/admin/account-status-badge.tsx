import { StatusBadge } from "@/components/feedback/status-badge";
import { accountStatusTones, type AccountStatus } from "@/lib/admin/status";
import { adminMessages } from "@/lib/i18n/messages/admin/common";

export function AccountStatusBadge({ status, lang }: { status: AccountStatus; lang: string }) {
  return <StatusBadge status={accountStatusTones[status]}>{adminMessages(lang).accountStatuses[status]}</StatusBadge>;
}

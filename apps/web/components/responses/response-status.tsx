import { StatusBadge } from "@/components/feedback/status-badge";
import type { Locale } from "@/lib/i18n/locale";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responseTones, type ResponseStatus } from "@/lib/responses/presentation";

// The status of a response in words, as the employer or the partner reads it; for the employer, Updated while an edit
// has not been opened yet (FR-O2 AC9).
export function ResponseStatusBadge({
  lang,
  status,
  view,
  updatedUnseen = false,
}: {
  lang: Locale;
  status: ResponseStatus;
  view: "employer" | "partner";
  updatedUnseen?: boolean;
}) {
  const t = responseLabels(lang);
  return (
    <span className="flex flex-wrap items-center gap-2">
      <StatusBadge status={responseTones[status]}>{(view === "employer" ? t.employerStatus : t.partnerStatus)[status]}</StatusBadge>
      {view === "employer" && updatedUnseen ? <StatusBadge status="warning">{t.updatedBadge}</StatusBadge> : null}
    </span>
  );
}

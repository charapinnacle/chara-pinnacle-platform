import { Notice } from "@/components/forms/notice";
import type { Requirement } from "@/lib/dal/requirements";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { rich } from "@/lib/i18n/rich";
import { isClosingSoon } from "@/lib/requirements/lifecycle";

type RequirementStatusNoticeProps = {
  lang: Locale;
  requirement: Pick<Requirement, "status" | "closesOn" | "closeReason" | "statusChangedAt">;
  today: string;
  reminderDays: number;
};

// The status of a requirement, what it means for partners and the date that matters next (FR-M2 AC12, NFR-U4): the
// closing date of an open or paused requirement (both close on it, except a pause from a lapse), a warning once it closes within the reminder period,
// and when and why a closed or filled one ended.
export function RequirementStatusNotice({ lang, requirement, today, reminderDays }: RequirementStatusNoticeProps) {
  const t = requirementDetailTexts(lang).notice;
  const labels = requirementLabels(lang);
  const { status, closesOn, closeReason, statusChangedAt } = requirement;
  const soon = (status === "open" || status === "paused") && closesOn !== null && isClosingSoon(closesOn, today, reminderDays);
  const closes = closesOn ? (
    <p>{rich(t.closesOn(formatDate(closesOn, lang)), { time: (chunk) => <time dateTime={closesOn}>{chunk}</time> })}</p>
  ) : null;
  return (
    <Notice tone={soon ? "warning" : "info"} role="status">
      <p className="font-medium">{labels.statusNotices[status]}</p>
      {status === "open" ? closes : null}
      {soon && status === "open" ? <p>{t.extendHint}</p> : null}
      {status === "paused" ? (
        <>
          {closes}
          <p>{t.pausedNote}</p>
        </>
      ) : null}
      {(status === "closed" || status === "filled") && closeReason ? (
        <p>
          {rich(labels.closeReasons[closeReason](formatDate(statusChangedAt, lang)), {
            time: (chunk) => <time dateTime={statusChangedAt}>{chunk}</time>,
          })}
        </p>
      ) : null}
    </Notice>
  );
}

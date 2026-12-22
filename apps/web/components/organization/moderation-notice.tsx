import { AppealState } from "@/components/appeals/appeal-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import type { AppealableDecision } from "@/lib/dal/appeals";
import type { PartnerProfileModeration } from "@/lib/dal/partner-profile";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { orgModerationMessages } from "@/lib/i18n/messages/company/org-moderation";
import { appealsPath } from "@/lib/routes";

type ModerationNoticeProps = { lang: string; moderation: PartnerProfileModeration; appeal: AppealableDecision | null };

// The partner sees that its profile was hidden by moderation and why (FR-S1 AC12, DSA Art. 17 and 20): every member reads
// the badge, the statement of reasons and the state of an appeal; the owner and admins get the Appeal button.
export function ModerationNotice({ lang, moderation, appeal }: ModerationNoticeProps) {
  if (moderation.state !== "hidden") return null;
  const t = orgModerationMessages(lang);
  return (
    <Notice tone="warning" role="status" aria-labelledby="moderation-heading">
      <div className="grid gap-2">
        <h2 id="moderation-heading" className="flex flex-wrap items-center gap-2 text-body font-semibold">
          <StatusBadge status="danger">{t.hiddenBadge}</StatusBadge>
          {t.profileHiddenTitle}
        </h2>
        <p>
          {moderation.decision ? t.hiddenOn(formatDate(moderation.decision.decidedAt, asLocale(lang))) : t.hidden}{" "}
          {t.profileHiddenEffect}
        </p>
        {moderation.decision ? (
          <div className="grid gap-1">
            <p className="font-semibold">{t.statementOfReasons}</p>
            <blockquote className="border-s-2 border-warning-border ps-3 whitespace-pre-line wrap-anywhere">{moderation.decision.reasons}</blockquote>
          </div>
        ) : null}
        {appeal ? (
          <AppealState decision={appeal} lang={asLocale(lang)} />
        ) : (
          <p>
            <TextLink href={appealsPath(lang)}>{t.seeDecisions}</TextLink>
          </p>
        )}
      </div>
    </Notice>
  );
}

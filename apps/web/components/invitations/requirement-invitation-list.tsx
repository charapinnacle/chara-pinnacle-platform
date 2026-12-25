import { Send } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { InvitationStatusBadge } from "@/components/invitations/invitation-status";
import { WithdrawInvitationButton } from "@/components/invitations/withdraw-invitation-button";
import { Card } from "@/components/layout/card";
import { MessageButton } from "@/components/messaging/message-button";
import type { RequirementInvitation } from "@/lib/dal/invitations";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { invitationTrackingMessages } from "@/lib/i18n/messages/network/invitation-tracking";
import { rich } from "@/lib/i18n/rich";
import { canWithdraw } from "@/lib/invitations/presentation";
import { partnerProfileForPath, requirementResponsePath } from "@/lib/routes";

function DateLine({ template, value, lang }: { template: (date: string) => string; value: string | null; lang: Locale }) {
  if (!value) return null;
  return <span>{rich(template(formatDate(value, lang)), { time: (chunk) => <time dateTime={value}>{chunk}</time> })}</span>;
}

type RequirementInvitationListProps = {
  lang: Locale;
  slug: string;
  requirementId: string;
  invitations: RequirementInvitation[];
  // The response of each responded invitation, by invitation id (FR-O1 AC9: Responded links to it).
  responseOf: Readonly<Record<string, string>>;
  canManage: boolean;
  // Set while release 2c is on: an accepted or answered invitation offers Message (FR-P1).
  messaging: boolean;
  // Where an empty list leads: the directory, and the suggestions when the requirement has them.
  findPartnersHref: string;
  suggestionsHref: string | null;
};

// The partners invited to one requirement with the status of each (FR-O1 step Track, AC9): the name (a link to the
// profile while the partner is listed), the status in words with its dates, the decline reason, where the employer
// chose the partner and the criteria it met then (FR-M3 AC9), and Withdraw before a response for an owner or admin.
// Never who invited. A responded invitation links its response; an accepted or answered one offers Message while release 2c
// is on.
export function RequirementInvitationList({
  lang,
  slug,
  requirementId,
  invitations,
  responseOf,
  canManage,
  messaging,
  findPartnersHref,
  suggestionsHref,
}: RequirementInvitationListProps) {
  const t = invitationTrackingMessages(lang);
  const typeLabels = formsMessages(lang).organizationTypes;
  if (invitations.length === 0) {
    return (
      <EmptyState icon={Send} title={t.noneInvited} description={t.noneInvitedDescription}>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <TextLink standalone href={findPartnersHref}>
            {t.findPartners}
          </TextLink>
          {suggestionsHref ? (
            <TextLink standalone href={suggestionsHref}>
              {t.suggestedPartners}
            </TextLink>
          ) : null}
        </div>
      </EmptyState>
    );
  }

  return (
    <ul className="grid gap-3" aria-label={t.invitedPartners}>
      {invitations.map((invitation) => {
        const messageable = messaging && (invitation.status === "accepted" || invitation.status === "responded");
        const withdrawable = canManage && canWithdraw(invitation.status);
        return (
          <Card as="li" key={invitation.id} className="gap-2">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div className="grid min-w-0 gap-1">
                <h2 className="text-h3 break-words">
                  {invitation.partnerSlug ? (
                    <TextLink href={partnerProfileForPath(lang, invitation.partnerSlug, slug)}>{invitation.partnerName}</TextLink>
                  ) : (
                    invitation.partnerName
                  )}
                </h2>
                <p className="text-small text-muted-foreground">{typeLabels[invitation.partnerType]}</p>
              </div>
              <InvitationStatusBadge status={invitation.status} view="employer" lang={lang} />
            </div>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-small text-muted-foreground">
              <DateLine template={t.dates.invited} value={invitation.invitedAt} lang={lang} />
              <DateLine template={t.dates.seen} value={invitation.viewedAt} lang={lang} />
              <DateLine template={t.dates.answered} value={invitation.answeredAt} lang={lang} />
              <DateLine template={t.dates.responded} value={invitation.respondedAt} lang={lang} />
              <DateLine template={t.dates.withdrawn} value={invitation.withdrawnAt} lang={lang} />
              <DateLine template={t.dates.expired} value={invitation.expiredAt} lang={lang} />
            </p>
            {invitation.status === "responded" && responseOf[invitation.id] ? (
              <p>
                <TextLink href={requirementResponsePath(lang, slug, requirementId, responseOf[invitation.id])}>
                  <span aria-hidden>{t.seeResponse}</span>
                  <span className="sr-only">{t.seeResponseOf(invitation.partnerName)}</span>
                </TextLink>
              </p>
            ) : null}
            {invitation.status === "declined" ? (
              <p className="text-body break-words whitespace-pre-line">
                {invitation.declineReason ? t.reason(invitation.declineReason) : t.noReason}
              </p>
            ) : null}
            <p className="text-small text-muted-foreground">
              {invitation.suggestionCriteria && invitation.suggestionCriteria.length > 0
                ? t.sourceWithCriteria(
                    t.sources[invitation.source],
                    invitation.suggestionCriteria.map((criterion) => t.criteria[criterion]).join(t.criteriaSeparator),
                  )
                : t.sources[invitation.source]}
            </p>
            {messageable || withdrawable ? (
              <div className="flex flex-wrap gap-2">
                {messageable ? (
                  <MessageButton contextType="requirement_invitation" contextId={invitation.id} slug={slug} recipient={invitation.partnerName} />
                ) : null}
                {withdrawable ? (
                  <WithdrawInvitationButton slug={slug} requirementId={requirementId} invitationId={invitation.id} partnerName={invitation.partnerName} />
                ) : null}
              </div>
            ) : null}
          </Card>
        );
      })}
    </ul>
  );
}

import { Inbox } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { ResponseStatusBadge } from "@/components/responses/response-status";
import type { RequirementResponse } from "@/lib/dal/responses";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import { feeText } from "@/lib/responses/presentation";
import { requirementInvitationsPath, requirementPartnersPath, requirementPath, requirementResponsePath } from "@/lib/routes";

const withTime = (text: string, dateTime: string) => rich(text, { time: (chunk) => <time dateTime={dateTime}>{chunk}</time> });

type RequirementResponseListProps = { lang: Locale; slug: string; requirementId: string; responses: RequirementResponse[] };

// The responses to one requirement, oldest first (FR-O2 steps Submit and Edit, AC9; FR-N2 AC9): each partner's name,
// whether it came through an invitation, the status with Updated until the edit is opened, the workers, the date and
// the fee; a withdrawn response shows the date and the reason and offers nothing to decide.
export function RequirementResponseList({ lang, slug, requirementId, responses }: RequirementResponseListProps) {
  const t = responseViewMessages(lang);
  if (responses.length === 0) {
    return (
      <EmptyState icon={Inbox} title={t.noResponses} description={t.noResponsesEmployer}>
        <span className="flex flex-wrap justify-center gap-x-6">
          <TextLink standalone href={requirementPartnersPath(lang, slug, requirementId)}>
            {t.invitePartners}
          </TextLink>
          <TextLink standalone href={requirementInvitationsPath(lang, slug, requirementId)}>
            {t.seeInvitations}
          </TextLink>
          <TextLink standalone href={requirementPath(lang, slug, requirementId)}>
            {t.seeStatus}
          </TextLink>
        </span>
      </EmptyState>
    );
  }
  return (
    <ul className="grid gap-3" aria-label={t.responses}>
      {responses.map((response) => (
        <Card as="li" key={response.id} className="gap-2">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <h2 className="text-h3 min-w-0 break-words">
              <TextLink href={requirementResponsePath(lang, slug, requirementId, response.id)}>{response.partnerName}</TextLink>
            </h2>
            <ResponseStatusBadge lang={lang} status={response.status} view="employer" updatedUnseen={response.updatedUnseen} />
          </div>
          <p className="text-small text-muted-foreground">{response.invitationId ? t.invited : t.marketplace}</p>
          {response.status === "withdrawn" ? (
            <>
              <p className="text-body">
                {response.withdrawnAt
                  ? withTime(t.withdrawnOn(formatDate(response.withdrawnAt, lang)), response.withdrawnAt)
                  : t.withdrawn}
              </p>
              <p className="text-body break-words whitespace-pre-line">
                {response.withdrawalReason ? t.reason(response.withdrawalReason) : t.noReason}
              </p>
            </>
          ) : (
            <p className="text-body">
              {withTime(
                t.offerSummary(
                  response.capacity,
                  formatDate(response.availableFrom, lang),
                  feeText(response.feeModel, response.feeAmount, response.feeCurrency, lang),
                ),
                response.availableFrom,
              )}
            </p>
          )}
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-small text-muted-foreground">
            <span>{withTime(t.receivedOn(formatDate(response.createdAt, lang)), response.createdAt)}</span>
            {response.version > 1 ? (
              <span>{withTime(t.versionChanged(response.version, formatDate(response.updatedAt, lang)), response.updatedAt)}</span>
            ) : null}
          </p>
        </Card>
      ))}
    </ul>
  );
}

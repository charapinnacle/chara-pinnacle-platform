import { Inbox } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { InvitationStatusBadge } from "@/components/invitations/invitation-status";
import { listMyInvitations } from "@/lib/dal/invitations";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { invitationInboxMessages } from "@/lib/i18n/messages/network/invitation-inbox";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import { rich } from "@/lib/i18n/rich";
import { inboxQuery, type InboxParams } from "@/lib/invitations/presentation";
import { workersText } from "@/lib/requirements/presentation";
import { invitationPath, invitationsPath } from "@/lib/routes";

type InvitationInboxProps = { lang: Locale; slug: string; organizationId: string; params: InboxParams; countries: Map<string, string> };

// One page of the invitations a recruitment or staffing company received, newest first (FR-O1 AC8): each names the
// requirement and the employer (the invitation reveals it, decision 3.2) with its status; destination, workers and
// start date while it is pending, accepted or responded. Reading the list marks nothing seen.
export async function InvitationInbox({ lang, slug, organizationId, params, countries }: InvitationInboxProps) {
  const t = invitationInboxMessages(lang);
  const { invitations, nextCursor, cursorIgnored } = await listMyInvitations(organizationId, params.status, params.cursor);
  const first = invitationsPath(lang, slug, inboxQuery({ status: params.status, cursor: null }));

  if (invitations.length === 0) {
    return (
      <div role="status">
        {params.status ? (
          <EmptyState icon={Inbox} title={t.noneWithStatus(invitationStatusMessages(lang).partner[params.status])}>
            <TextLink standalone href={invitationsPath(lang, slug)}>
              {t.showAll}
            </TextLink>
          </EmptyState>
        ) : (
          <EmptyState icon={Inbox} title={t.noneYet} description={t.noneYetDescription} />
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {cursorIgnored ? (
        <Notice tone="info" role="status">
          {t.pageGone}
        </Notice>
      ) : null}
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {nextCursor !== null ? t.shownMore(invitations.length) : t.shown(invitations.length)}
      </p>
      <ul className="divide-y border-y" aria-label={t.title}>
        {invitations.map((invitation) => (
          <li key={invitation.id} className="grid gap-2 py-5">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h2 className="text-h3 min-w-0">
                <TextLink href={invitationPath(lang, slug, invitation.id)} className="break-words">
                  {invitation.title}
                </TextLink>
              </h2>
              <InvitationStatusBadge status={invitation.status} view="partner" lang={lang} />
            </div>
            <p className="text-body break-words">{invitation.employerName}</p>
            {invitation.countryCode && invitation.workersNeeded !== null ? (
              <p className="text-small text-muted-foreground">
                {countries.get(invitation.countryCode) ?? invitation.countryCode} · {workersText(invitation.workersNeeded, lang)}
                {invitation.startDate ? (
                  <>
                    {" "}
                    · {rich(t.starts(formatDate(invitation.startDate, lang)), {
                      time: (chunk) => <time dateTime={invitation.startDate ?? undefined}>{chunk}</time>,
                    })}
                  </>
                ) : null}
              </p>
            ) : null}
            <p className="text-small text-muted-foreground">
              {rich(t.invited(formatDate(invitation.invitedAt, lang)), {
                time: (chunk) => <time dateTime={invitation.invitedAt}>{chunk}</time>,
              })}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {nextCursor ? (
          <TextLink standalone href={invitationsPath(lang, slug, inboxQuery({ status: params.status, cursor: nextCursor }))}>
            {t.showMore}
          </TextLink>
        ) : null}
        {params.cursor ? (
          <TextLink standalone href={first}>
            {t.firstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}

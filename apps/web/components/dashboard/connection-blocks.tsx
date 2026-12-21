import { BlockCard, Figure } from "@/components/dashboard/block-card";
import { TextLink } from "@/components/forms/text-link";
import { matchingWorkersText, type EmployerRequests, type MatchingAudience, type MatchingWorkers } from "@/lib/dashboard/connections";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardConnectionMessages } from "@/lib/i18n/messages/company/dashboard-connections";
import { messagesPath } from "@/lib/routes";

type Place = { lang: Locale; slug: string };

// The unread messages of the organisation's conversations (FR-R3, FR-R4, FR-R5 release 2c; NFR-U4), read with the page.
// An owner or admin at aal1 reads no conversation of the organisation (V63), so the block says what opens it.
export function UnreadMessagesCard({ unread, lang, slug, lockedHref }: Place & { unread: number; lockedHref: string | null }) {
  const t = dashboardConnectionMessages(lang);
  const inbox = messagesPath(lang, slug);
  if (lockedHref) {
    return (
      <BlockCard id="unread-messages-heading" title={t.unreadMessages}>
        <p className="text-body text-muted-foreground">{t.ownersReadAfterCheck}</p>
        <TextLink standalone href={lockedHref}>
          {dashboardMessages(lang).completeTwoStepCheck}
        </TextLink>
      </BlockCard>
    );
  }
  return (
    <BlockCard id="unread-messages-heading" title={t.unreadMessages}>
      {unread === 0 ? (
        <p className="text-body text-muted-foreground">{t.noUnread}</p>
      ) : (
        <dl>
          <Figure label={t.unreadMessages}>
            <span className="text-figure tabular-nums">{formatCount(unread, lang)}</span>
          </Figure>
        </dl>
      )}
      <TextLink standalone href={inbox}>
        {unread === 0 ? t.openMessages : unread === 1 ? t.readUnreadOne : t.readUnreadMany}
      </TextLink>
    </BlockCard>
  );
}

type MatchingWorkersProps = {
  value: MatchingWorkers;
  audience: MatchingAudience;
  findWorkersHref: string;
  // Where the plan is changed, for the owner and admins; null for a member.
  billingHref: string | null;
  lang: Locale;
};

// The number of workers who chose to be visible and fit the organisation (FR-R5 AC5, AC6): never a name, photo or card.
// Without the right to search the block says why, with the way to a paid plan for those who choose it.
export function MatchingWorkersCard({ value, audience, findWorkersHref, billingHref, lang }: MatchingWorkersProps) {
  const t = dashboardConnectionMessages(lang);
  if (value.kind === "unavailable") {
    const upgrade = value.reason === "feature_not_in_plan";
    return (
      <BlockCard id="matching-workers-heading" title={t.matchingWorkers}>
        <p className="text-body text-muted-foreground">{t.unavailable[value.reason]}</p>
        {upgrade && billingHref ? (
          <TextLink standalone href={billingHref}>
            {t.upgradeYourPlan}
          </TextLink>
        ) : upgrade ? (
          <p className="text-small text-muted-foreground">{t.askOwnerToUpgrade}</p>
        ) : null}
      </BlockCard>
    );
  }
  return (
    <BlockCard id="matching-workers-heading" title={t.matchingWorkers}>
      {value.kind === "count" && value.count > 0 ? (
        <dl>
          <Figure label={t.visibleWorkersWhoMatch}>
            <span className="text-figure tabular-nums">{formatCount(value.count, lang)}</span>
          </Figure>
        </dl>
      ) : null}
      <p className={value.kind === "count" && value.count > 0 ? "text-small text-muted-foreground" : "text-body text-muted-foreground"}>
        {matchingWorkersText(value, audience, lang)}
      </p>
      <TextLink standalone href={findWorkersHref}>
        {t.findWorkers}
      </TextLink>
    </BlockCard>
  );
}

// The employer's own inquiries and workforce requests to partners: those still waiting and those answered.
export function EmployerRequestsCard({ requests, lang, slug, findPartnersHref }: Place & { requests: EmployerRequests; findPartnersHref: string }) {
  const t = dashboardConnectionMessages(lang);
  const empty = requests.waiting === 0 && requests.answered === 0;
  return (
    <BlockCard id="employer-requests-heading" title={t.inquiriesAndRequests}>
      {empty ? (
        <>
          <p className="text-body text-muted-foreground">{t.sendInquiry}</p>
          <TextLink standalone href={findPartnersHref}>
            {t.findPartners}
          </TextLink>
        </>
      ) : (
        <>
          <dl className="grid gap-3">
            {requests.waiting > 0 ? <Figure label={t.waitingForPartner}>{formatCount(requests.waiting, lang)}</Figure> : null}
            {requests.answered > 0 ? <Figure label={t.answeredByPartner}>{formatCount(requests.answered, lang)}</Figure> : null}
          </dl>
          <TextLink standalone href={messagesPath(lang, slug)}>
            {requests.answered > 0 ? t.readPartnersAnswers : t.seeConversations}
          </TextLink>
        </>
      )}
    </BlockCard>
  );
}

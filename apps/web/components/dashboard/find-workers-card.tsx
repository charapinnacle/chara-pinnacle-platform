import { Panel } from "@/components/dashboard/panel";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { contactRequestsText, type ContactRequestCounts } from "@/lib/dashboard/connections";
import type { MyCard } from "@/lib/dal/worker-visibility";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardWorkerMessages } from "@/lib/i18n/messages/company/dashboard-worker";
import { rich } from "@/lib/i18n/rich";
import { contactRequestsPath, findWorkersCardPath } from "@/lib/routes";

type FindWorkersCardProps = { lang: Locale; card: MyCard; requests: Promise<ContactRequestCounts> };

// The contact requests the worker received (FR-Q1 AC10), with the way to answer those that wait. A request that waits
// survives a withdrawal, so it is shown whether or not the card is visible.
function ContactRequestsLine({ lang, counts, visible }: { lang: Locale; counts: ContactRequestCounts; visible: boolean }) {
  if (!visible && counts.received === 0) return null;
  const t = dashboardWorkerMessages(lang);
  return (
    <div className="grid gap-1">
      <p className="text-small">{contactRequestsText(counts, lang)}</p>
      {counts.received > 0 ? (
        <TextLink standalone="flush" href={contactRequestsPath(lang)} className="text-small">
          {counts.pending > 0 ? t.answerContactRequests : t.seeContactRequests}
        </TextLink>
      ) : null}
    </div>
  );
}

// The state of the worker's Find Workers card on the dashboard (FR-Q1 AC10; NFR-U4): visible or not, and the next step.
export function FindWorkersCard({ lang, card, requests }: FindWorkersCardProps) {
  const href = findWorkersCardPath(lang);
  const t = dashboardWorkerMessages(lang);
  return (
    <Card as="section" aria-labelledby="find-workers-heading" padding="lg" elevated className="content-start gap-3">
      <h2 id="find-workers-heading" className="text-h2">
        {t.findWorkers}
      </h2>
      {card.visible ? (
        <>
          <p className="flex flex-wrap items-center gap-2 text-body">
            <StatusBadge status="success">{t.visibleInFindWorkers}</StatusBadge>
          </p>
          {card.confirmBy ? (
            <p className="text-small">{t.confirmBy(formatDate(card.confirmBy, lang))}</p>
          ) : null}
          <TextLink standalone="flush" href={href} className="text-small">
            {card.confirmBy ? t.confirmOrTurnOff : t.turnOff}
          </TextLink>
        </>
      ) : (
        <>
          <p className="flex flex-wrap items-center gap-2 text-body">
            <StatusBadge status="neutral">{t.notVisibleInFindWorkers}</StatusBadge>
          </p>
          <p className="text-small text-muted-foreground">
            {card.optedIn ? t.hiddenWhileSuspended : t.letEmployersFind}
          </p>
          <TextLink standalone="flush" href={href} className="text-small">
            {rich(t.learnMore, { hidden: (chunk) => <span className="sr-only">{chunk}</span> })}
          </TextLink>
        </>
      )}
      <Panel promise={requests} errorTitle={t.contactRequestsNotCounted}>
        {(counts) => <ContactRequestsLine lang={lang} counts={counts} visible={card.visible} />}
      </Panel>
    </Card>
  );
}

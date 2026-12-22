import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { DetailList } from "@/components/layout/detail-list";
import { planFacts, subscriptionStatusLabel, subscriptionStatusTones, type SoldPlan } from "@/lib/billing/presentation";
import type { Subscription } from "@/lib/dal/billing";
import type { Locale } from "@/lib/i18n/locale";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";

type PlanSummaryProps = { subscription: Subscription | null; plan: SoldPlan | undefined; partner?: boolean; lang: Locale };

// The plan, its state and the dates that go with it. No subscription row means the free plan of the organisation; only
// canceled rows mean a lapsed plan, which keeps read access to past applicants (FR-G4); a lapsed partner keeps its
// listed profile and everything it entered (FR-R1 lapse).
export function PlanSummary({ subscription, plan, partner = false, lang }: PlanSummaryProps) {
  const t = billingPageMessages(lang);
  const live = subscription !== null && subscription.status !== "canceled";
  const items = live
    ? [
        { label: t.summary.plan, value: subscription.planName ?? t.summary.plan },
        {
          label: t.summary.status,
          value: (
            <StatusBadge status={subscriptionStatusTones[subscription.status]}>
              {subscriptionStatusLabel(subscription.status, lang)}
            </StatusBadge>
          ),
        },
      ]
    : [
        { label: t.summary.plan, value: subscription ? t.summary.noActivePlan : t.summary.freePlan },
        ...(subscription ? [] : [{ label: t.summary.status, value: t.summary.noSubscription }]),
      ];

  return (
    <Card as="section" aria-labelledby="plan-heading">
      <h2 id="plan-heading" className="text-h2">
        {t.summary.heading}
      </h2>
      <DetailList items={items} />
      {live ? (
        <ul className="grid gap-1 text-body">
          {planFacts(subscription, plan, lang).map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      ) : subscription ? (
        <>
          <p className="text-body">
            {partner ? t.summary.freePlanPartner : t.summary.freePlanEmployer}
          </p>
          <TextLink standalone href="#plans">
            {t.choices.heading}
          </TextLink>
        </>
      ) : null}
    </Card>
  );
}

import { DateText } from "@/components/dashboard/date-text";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import type { DashboardPlan } from "@/lib/dal/dashboard";
import { daysLeft, planStatusTones } from "@/lib/dashboard/plan-status";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { rich } from "@/lib/i18n/rich";

// children is a line of usage under the plan, such as the open workforce requirements of release 2b (FR-M4).
type PlanCardProps = { plan: DashboardPlan; now: Date; billingHref: string | null; lang: Locale; children?: React.ReactNode };

// The plan on one line: its name and status, the date that matters, and the way to billing. The plan name is the one in
// billing.plans. Only an owner or an admin gets the link to the billing page (billingHref); a member is told whom to ask.
// No provider reference reaches this component.
export function PlanCard({ plan, now, billingHref, lang, children }: PlanCardProps) {
  const t = dashboardMessages(lang);
  const free = plan.status === "free";
  const { trialEndsAt, currentPeriodEnd } = plan;
  return (
    <Card as="section" aria-labelledby="plan-heading" padding="md" className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <h2 id="plan-heading" className="text-small font-medium text-muted-foreground">
        {t.plan}
      </h2>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-h2">{plan.planName}</span>
        <StatusBadge status={planStatusTones[plan.status]}>
          <span className="sr-only">{t.status}</span>
          {t.planStatus[plan.status]}
        </StatusBadge>
      </p>
      {plan.status === "trialing" && trialEndsAt ? (
        <p className="text-small text-muted-foreground">
          {rich(t.trialEnds(t.daysLeft(daysLeft(trialEndsAt, now))), { date: () => <DateText date={trialEndsAt} lang={lang} /> })}
        </p>
      ) : null}
      {plan.status === "active" && currentPeriodEnd ? (
        <p className="text-small text-muted-foreground">
          {rich(t.nextBillingDate, { date: () => <DateText date={currentPeriodEnd} lang={lang} /> })}
        </p>
      ) : null}
      {billingHref ? (
        <TextLink standalone="flush" href={billingHref} className="ms-auto text-small">
          {free ? t.choosePlan : t.manageBilling}
        </TextLink>
      ) : free ? (
        <p className="text-small text-muted-foreground">{t.askOwnerToChoosePlan}</p>
      ) : null}
      {children ? <div className="basis-full">{children}</div> : null}
    </Card>
  );
}

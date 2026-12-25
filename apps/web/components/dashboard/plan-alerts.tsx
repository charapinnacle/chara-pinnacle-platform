import { PastDueAlert } from "@/components/billing/past-due-alert";
import { DateText } from "@/components/dashboard/date-text";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import type { DashboardPlan } from "@/lib/dal/dashboard";
import { trialAlert } from "@/lib/dashboard/plan-status";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { rich } from "@/lib/i18n/rich";

type PlanAlertsProps = { plan: DashboardPlan; now: Date; slug: string; billingHref: string | null; lang: Locale };

// What needs attention above the numbers: the end of the trial, a failed payment, a subscription that has ended. The
// link to the billing page and the failed-payment warning are for an owner or an admin only (billingHref): a member
// sees the status on the plan card.
export function PlanAlerts({ plan, now, slug, billingHref, lang }: PlanAlertsProps) {
  const t = dashboardMessages(lang);
  const { trialEndsAt } = plan;
  const trial = trialAlert(plan.status, trialEndsAt, now);
  return (
    <>
      {trial.alert && trialEndsAt ? (
        <Notice tone="warning" role="alert">
          <div className="grid gap-1">
            <p>{rich(t.trialEndsOn(t.daysLeft(trial.daysLeft)), { date: () => <DateText date={trialEndsAt} lang={lang} /> })}</p>
            {billingHref ? (
              <TextLink href={billingHref} className="justify-self-start">
                {t.choosePlanToKeepVacancies}
              </TextLink>
            ) : null}
          </div>
        </Notice>
      ) : null}
      {plan.status === "past_due" && plan.pastDueSince && billingHref ? (
        <PastDueAlert slug={slug} pastDueSince={plan.pastDueSince} now={now} lang={lang} />
      ) : null}
      {plan.subscriptionEnded ? (
        <Notice tone="info" role="status">
          {t.subscriptionEnded}
        </Notice>
      ) : null}
    </>
  );
}

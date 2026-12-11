import { TextLink } from "@/components/forms/text-link";
import { Notice } from "@/components/forms/notice";
import { Card, CardFooter, CardHeader } from "@/components/layout/card";
import { daysText, shortPriceLine, type SoldPlan } from "@/lib/billing/presentation";
import { formatShortDate } from "@/lib/i18n/format";

// freeMonthEnds: the organisation is in its free first month until then, and a plan chosen now is first paid that day;
// freeMonthOver: that day has passed, so a plan chosen now is paid at once.
type PlanChoicesProps = {
  plans: SoldPlan[];
  checkoutHref: ((planCode: string) => string) | null;
  offerTrial: boolean;
  freeMonthEnds?: string | null;
  freeMonthOver?: boolean;
};

// The plans sold online, each leading to the confirmation step where the final trial eligibility is decided (FR-G2); with
// no checkoutHref (payments not available yet) they are listed without a way to buy.
export function PlanChoices({ plans, checkoutHref, offerTrial, freeMonthEnds = null, freeMonthOver = false }: PlanChoicesProps) {
  const firstPayment = freeMonthEnds ? (freeMonthOver ? "First payment at once" : `First payment on ${formatShortDate(freeMonthEnds)}`) : null;
  return (
    <section id="plans" aria-labelledby="plans-heading" className="grid gap-3">
      <h2 id="plans-heading" className="text-h2">
        Choose a plan
      </h2>
      <Notice tone="info" role="status">
        {freeMonthEnds
          ? freeMonthOver
            ? `Your free first month ran until ${formatShortDate(freeMonthEnds)}, and no payment was taken. Choose a plan to continue.`
            : `Your first month is free until ${formatShortDate(freeMonthEnds)}, and no payment was taken. Choose a plan to continue after that.`
          : "You have no active subscription, and no payment was taken."}
      </Notice>
      <ul className="grid gap-3">
        {plans.map((plan) => {
          const trial = offerTrial && plan.trialDays > 0;
          const label = firstPayment ? "Choose this plan" : trial ? `Start ${plan.trialDays}-day free trial` : "Subscribe";
          return (
            <Card as="li" key={plan.code} className="gap-1">
              <CardHeader>
                <h3 className="font-medium">{plan.name}</h3>
                <p className="text-small text-muted-foreground">{shortPriceLine(plan)}</p>
                <p className="text-small text-muted-foreground">
                  {firstPayment ?? (trial ? `${daysText(plan.trialDays)} free trial` : "No free trial")}
                </p>
              </CardHeader>
              {checkoutHref ? (
                <CardFooter>
                  <TextLink
                    standalone
                    href={checkoutHref(plan.code)}
                    aria-label={firstPayment ? `Choose the ${plan.name} plan` : trial ? `${label} of ${plan.name}` : `${label} to ${plan.name}`}
                  >
                    {label}
                  </TextLink>
                </CardFooter>
              ) : null}
            </Card>
          );
        })}
      </ul>
    </section>
  );
}

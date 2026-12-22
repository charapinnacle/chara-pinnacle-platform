import { TextLink } from "@/components/forms/text-link";
import { Notice } from "@/components/forms/notice";
import { Card, CardFooter, CardHeader } from "@/components/layout/card";
import { shortPriceLine, type SoldPlan } from "@/lib/billing/presentation";
import { formatShortDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";
import { billingPlansMessages } from "@/lib/i18n/messages/company/billing-plans";

// freeMonthEnds: the organisation is in its free first month until then, and a plan chosen now is first paid that day;
// freeMonthOver: that day has passed, so a plan chosen now is paid at once.
type PlanChoicesProps = {
  plans: SoldPlan[];
  checkoutHref: ((planCode: string) => string) | null;
  offerTrial: boolean;
  freeMonthEnds?: string | null;
  freeMonthOver?: boolean;
  lang: Locale;
};

// The plans sold online, each leading to the confirmation step where the final trial eligibility is decided (FR-G2); with
// no checkoutHref (payments not available yet) they are listed without a way to buy.
export function PlanChoices({ plans, checkoutHref, offerTrial, freeMonthEnds = null, freeMonthOver = false, lang }: PlanChoicesProps) {
  const t = billingPageMessages(lang).choices;
  const firstPayment = freeMonthEnds
    ? freeMonthOver
      ? t.firstPaymentAtOnce
      : t.firstPaymentOn(formatShortDate(freeMonthEnds, lang))
    : null;
  return (
    <section id="plans" aria-labelledby="plans-heading" className="grid gap-3">
      <h2 id="plans-heading" className="text-h2">
        {t.heading}
      </h2>
      <Notice tone="info" role="status">
        {freeMonthEnds
          ? freeMonthOver
            ? t.freeMonthRan(formatShortDate(freeMonthEnds, lang))
            : t.freeMonthUntil(formatShortDate(freeMonthEnds, lang))
          : t.noSubscription}
      </Notice>
      <ul className="grid gap-3">
        {plans.map((plan) => {
          const trial = offerTrial && plan.trialDays > 0;
          const label = firstPayment ? t.chooseThisPlan : trial ? t.startTrial(plan.trialDays) : t.subscribe;
          return (
            <Card as="li" key={plan.code} className="gap-1">
              <CardHeader>
                <h3 className="font-medium">{plan.name}</h3>
                <p className="text-small text-muted-foreground">{shortPriceLine(plan, lang)}</p>
                <p className="text-small text-muted-foreground">
                  {firstPayment ?? (trial ? billingPlansMessages(lang).freeTrial(plan.trialDays) : t.noFreeTrial)}
                </p>
              </CardHeader>
              {checkoutHref ? (
                <CardFooter>
                  <TextLink
                    standalone
                    href={checkoutHref(plan.code)}
                    aria-label={
                      firstPayment ? t.chooseNamed(plan.name) : trial ? t.startTrialOf(plan.trialDays, plan.name) : t.subscribeTo(plan.name)
                    }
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

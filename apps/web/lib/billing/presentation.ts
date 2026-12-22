import { graceEnd } from "@/lib/dashboard/plan-status";
import { formatDate, formatShortDate } from "@/lib/i18n/format";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { billingPlansMessages } from "@/lib/i18n/messages/company/billing-plans";
import type { StatusTone } from "@/lib/status-tone";

export type SoldPlan = {
  code: string;
  name: string;
  priceMinor: number;
  currency: string;
  interval: string;
  trialDays: number;
};

export type SubscriptionStatus = "trialing" | "active" | "past_due" | "canceled" | "paused";

export function subscriptionStatusLabel(status: SubscriptionStatus, lang: Locale): string {
  return billingPlansMessages(lang).statuses[status];
}

export const subscriptionStatusTones = {
  trialing: "info",
  active: "success",
  past_due: "danger",
  canceled: "neutral",
  paused: "warning",
} as const satisfies Record<SubscriptionStatus, StatusTone>;

export function formatPrice(minor: number, currency: string, lang: Locale): string {
  const format = new Intl.NumberFormat(intlLocale(lang), { style: "currency", currency, currencyDisplay: "code" });
  const digits = format.resolvedOptions().maximumFractionDigits ?? 2;
  return format.format(minor / 10 ** digits).replace(/\s/g, " ");
}

type PricedPlan = Pick<SoldPlan, "priceMinor" | "currency" | "interval">;

// The words of a billing interval: the plan records sell "month" only (a check constraint), "year" is ready for later.
export function intervalWords(interval: string, lang: Locale) {
  const { intervals } = billingPlansMessages(lang);
  return interval === "year" ? intervals.year : intervals.month;
}

// "EUR 39.00 per month".
export function perInterval(plan: PricedPlan, lang: Locale): string {
  return billingPlansMessages(lang).pricePer(formatPrice(plan.priceMinor, plan.currency, lang), intervalWords(plan.interval, lang).per);
}

export function priceLine(plan: PricedPlan, lang: Locale): string {
  return billingPlansMessages(lang).priceLine(perInterval(plan, lang));
}

export function shortPriceLine(plan: PricedPlan, lang: Locale): string {
  return billingPlansMessages(lang).shortPriceLine(perInterval(plan, lang));
}

export type PlanChange = { kind: "upgrade" | "downgrade"; label: string; plan: SoldPlan };

// What the portal can switch the current plan to (Phase 1): the other plans sold online with the same billing interval,
// as an upgrade when they cost more and a downgrade when they cost less; a plan at the same price is no change. A plan
// that is not sold online (Enterprise, the free plan) has none.
export function planChanges(currentCode: string, plans: SoldPlan[], lang: Locale): PlanChange[] {
  const current = plans.find((plan) => plan.code === currentCode);
  if (!current) return [];
  const t = billingPlansMessages(lang);
  return plans
    .filter((plan) => plan.code !== current.code && plan.interval === current.interval && plan.priceMinor !== current.priceMinor)
    .map((plan): PlanChange => {
      const kind = plan.priceMinor > current.priceMinor ? "upgrade" : "downgrade";
      return { kind, label: kind === "upgrade" ? t.upgradeTo(plan.name) : t.downgradeTo(plan.name), plan };
    });
}

type PlanFactsInput = {
  status: SubscriptionStatus;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAt: string | null;
  pastDueSince: string | null;
  freeMonth?: boolean;
};

// The dates and the amount that go with the status of a live subscription, as sentences. A subscription that ends
// shows its end and no next invoice; a failed payment shows the grace period and no next invoice. The free first month
// has no payment behind it: it shows its end and that nothing is charged.
export function planFacts(subscription: PlanFactsInput, plan: SoldPlan | undefined, lang: Locale): string[] {
  const { status, trialEndsAt, currentPeriodEnd, cancelAt, pastDueSince } = subscription;
  const t = billingPlansMessages(lang).facts;
  const short = (iso: string) => formatShortDate(iso, lang);
  if (subscription.freeMonth && status === "trialing" && trialEndsAt) {
    return [t.freeMonthUntil(short(trialEndsAt)), t.freeMonthNoCharge];
  }
  const facts: string[] = [];
  if (status === "trialing" && trialEndsAt) facts.push(t.trialEnds(short(trialEndsAt)));
  if (status === "past_due" && pastDueSince) {
    facts.push(t.paymentFailed(short(pastDueSince)));
    facts.push(t.graceEnds(short(graceEnd(new Date(pastDueSince)).toISOString())));
  }
  if (status === "paused") facts.push(t.paused);
  if (cancelAt) {
    facts.push(t.ends(short(cancelAt)));
  } else if (status === "trialing" && trialEndsAt && plan) {
    facts.push(t.firstPayment(formatPrice(plan.priceMinor, plan.currency, lang), short(trialEndsAt)));
  } else if (status === "active" && currentPeriodEnd) {
    facts.push(t.nextInvoice(formatDate(currentPeriodEnd, lang)));
    if (plan) facts.push(shortPriceLine(plan, lang));
  }
  return facts;
}

export function trialConversion(planName: string, lang: Locale): string {
  return billingPlansMessages(lang).trialConversion(planName);
}

type Disclosure = { title: string; text: string };

// The six things the person is told before the redirect (FR-G2, FR-R1 AC6): the trial period, the price after it, the
// billing frequency, the automatic conversion, how to cancel, and that a card is needed with no long-term commitment.
// trialUsed says that the legal entity already had its trial, so that the first payment is due at once and no trial
// period is shown. freeMonthDays is what is left of a free first month that is still running: the trial of the provider
// is then that many days, whatever trialUsed says.
export function checkoutDisclosures(plan: SoldPlan, trialUsed: boolean, freeMonthDays: number | null, lang: Locale): Disclosure[] {
  const trialDays = freeMonthDays ?? (trialUsed ? 0 : plan.trialDays);
  const t = billingPlansMessages(lang).disclosures;
  const interval = intervalWords(plan.interval, lang);
  return [
    {
      title: t.trialPeriod,
      text: freeMonthDays !== null && trialDays > 0 ? t.freeMonthLeft(trialDays) : trialDays > 0 ? t.trialFree(trialDays) : t.noTrial,
    },
    { title: trialDays > 0 ? t.priceAfterTrial : t.price, text: t.priceText(priceLine(plan, lang)) },
    { title: t.billingFrequency, text: t.billedEvery(interval.every) },
    {
      title: t.automaticConversion,
      text: trialDays > 0 ? trialConversion(plan.name, lang) : t.startsAsPaid(plan.name, interval.every),
    },
    { title: t.howToCancel, text: trialDays > 0 ? t.cancelBeforeTrialEnds : t.cancelAnyTime },
    { title: t.noCommitment, text: t.noCommitmentText(interval.fromTo) },
  ];
}

import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-plans.lt";
import ar from "#translations/company/billing-plans.ar";
import pl from "#translations/company/billing-plans.pl";
import cs from "#translations/company/billing-plans.cs";
import de from "#translations/company/billing-plans.de";

// The plans as the billing pages state them: the status of a subscription, a price per billing interval, the dates that
// go with a live subscription and the six disclosures before the payment page (FR-G2, FR-R1 AC6). Plan names are product
// names and stay as they are. intervals: the billing interval of a plan record ("month"; "year" is not sold yet).
export const en = {
  statuses: { trialing: "Trial", active: "Active", past_due: "Past due", canceled: "Cancelled", paused: "Paused" },
  intervals: {
    month: { per: "per month", every: "every month", fromTo: "from month to month" },
    year: { per: "per year", every: "every year", fromTo: "from year to year" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}, excluding VAT`,
  shortPriceLine: (pricePer: string) => `${pricePer} excl. VAT`,
  days: (count: number) => `${count} ${plural("en", count, { one: "day", other: "days" })}`,
  freeTrial: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free trial`,
  upgradeTo: (plan: string) => `Upgrade to ${plan}`,
  downgradeTo: (plan: string) => `Downgrade to ${plan}`,
  facts: {
    freeMonthUntil: (date: string) => `Free month until ${date}`,
    freeMonthNoCharge: "No card is needed and nothing is charged. Choose a plan to continue after that date.",
    trialEnds: (date: string) => `Trial ends ${date}`,
    paymentFailed: (date: string) => `Payment failed ${date}`,
    graceEnds: (date: string) => `Grace period ends ${date}`,
    paused: "Paused: the free plan applies until the subscription is resumed",
    ends: (date: string) => `Ends ${date}`,
    firstPayment: (price: string, date: string) => `First payment of ${price} excl. VAT on ${date}`,
    nextInvoice: (date: string) => `Next invoice ${date}`,
  },
  noCardTrial: "A new company gets its first month free on the smallest plan, without a card. Nothing is charged unless you choose a plan.",
  trialConversion: (plan: string) =>
    `When the trial ends, your subscription converts to the paid ${plan} plan and your payment method is charged automatically.`,
  disclosures: {
    trialPeriod: "Trial period",
    freeMonthLeft: (days: number) =>
      `${days} ${plural("en", days, { one: "day", other: "days" })} of your free first month ${plural("en", days, { one: "is", other: "are" })} left. Nothing is charged before it ends.`,
    trialFree: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free, starting when you confirm your payment details.`,
    noTrial: "There is no free trial: a free trial has already been used for this company, so the first payment is due at once.",
    priceAfterTrial: "Price after the trial",
    price: "Price",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "Billing frequency",
    billedEvery: (every: string) => `Billed ${every}.`,
    automaticConversion: "Automatic conversion",
    startsAsPaid: (plan: string, every: string) => `Your subscription starts as the paid ${plan} plan and renews automatically ${every}.`,
    howToCancel: "How to cancel",
    cancelBeforeTrialEnds: "Open Manage billing on the billing page and cancel before the trial ends, and you are not charged.",
    cancelAnyTime: "Open Manage billing on the billing page to cancel at any time.",
    noCommitment: "No long-term commitment",
    noCommitmentText: (fromTo: string) =>
      `A card is needed to start. There is no long-term commitment: the subscription runs ${fromTo} until you cancel.`,
  },
};

export const billingPlansMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-plans.lt"),
  ar: () => import("./billing-plans.ar"),
  pl: () => import("./billing-plans.pl"),
  cs: () => import("./billing-plans.cs"),
  de: () => import("./billing-plans.de"),
});

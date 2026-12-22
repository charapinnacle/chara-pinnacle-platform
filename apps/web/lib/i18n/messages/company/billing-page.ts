import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-page.lt";
import ar from "#translations/company/billing-page.ar";
import pl from "#translations/company/billing-page.pl";
import cs from "#translations/company/billing-page.cs";
import de from "#translations/company/billing-page.de";

// The billing page and the checkout page of an organisation: the current plan, the usage, the plans to choose, the
// portal actions, the warning after a failed payment and the company identifier that decides the free trial.
export const en = {
  checkoutTitle: "Confirm your plan",
  checkout: "Checkout",
  beforeYouContinue: "Before you continue",
  cardOnProvider: `You enter your card on the page of our payment provider. ${BRAND_NAME} never sees or stores your card details.`,
  changingPlanSoon: "Changing your plan online opens once payments are set up.",
  subscribingSoon: "You can compare the plans below. Subscribing online opens once payments are set up.",
  contactToStart: "To start now, <link>contact us</link>.",
  identifier: {
    heading: "Company identifier",
    fallbackKind: "Identifier",
    recorded: (kind: string, identifier: string) => `${kind}: <id>${identifier}</id>.`,
    decides: "It decides whether your company can have a free trial. It was recorded with your company details.",
    locked: "It cannot be changed once a payment has been started for the company.",
    correctOnProfile: "<link>Correct it on the company profile</link>.",
    recordedEditable: (kind: string, identifier: string) => `Recorded: ${kind} <id>${identifier}</id>.`,
    explain: "The identifier of your company decides whether it can have a free trial. Record it here, or enter it when you choose a plan.",
  },
  summary: {
    heading: "Current plan",
    plan: "Plan",
    status: "Status",
    noActivePlan: "No active plan",
    freePlan: "Free plan",
    noSubscription: "No subscription",
    freePlanPartner: "Free plan. Your company profile stays as it is and nothing you entered is deleted.",
    freePlanEmployer: "Free plan with read-only access to past applicants.",
  },
  choices: {
    heading: "Choose a plan",
    firstPaymentAtOnce: "First payment at once",
    firstPaymentOn: (date: string) => `First payment on ${date}`,
    freeMonthRan: (date: string) => `Your free first month ran until ${date}, and no payment was taken. Choose a plan to continue.`,
    freeMonthUntil: (date: string) => `Your first month is free until ${date}, and no payment was taken. Choose a plan to continue after that.`,
    noSubscription: "You have no active subscription, and no payment was taken.",
    chooseThisPlan: "Choose this plan",
    startTrial: (days: number) => `Start ${days}-day free trial`,
    subscribe: "Subscribe",
    noFreeTrial: "No free trial",
    chooseNamed: (plan: string) => `Choose the ${plan} plan`,
    startTrialOf: (days: number, plan: string) => `Start ${days}-day free trial of ${plan}`,
    subscribeTo: (plan: string) => `Subscribe to ${plan}`,
  },
  actions: {
    heading: "Plan, tax details and invoices",
    provider: `You manage these on the page of our payment provider. ${BRAND_NAME} never sees or stores your card details.`,
    changeTaxDetails: "Change tax details",
    viewInvoices: "View invoices",
  },
  usage: {
    heading: "Usage",
    notIncluded: "Not included in your plan",
    limitReached: "Limit reached",
    overLimit: "Over the limit",
    upgrade: "Upgrade",
    upgradeNamed: (name: string) => `Upgrade (${name})`,
    overLimitNotEnforced: "This is more than your plan includes. Nothing is blocked at the moment.",
    overLimitKept: {
      active_jobs: "Existing vacancies stay open. No more can be opened until usage is below the limit.",
      members: "Existing members stay. No more can be invited until usage is below the limit.",
      markets: "The countries you serve stay on your profile. No more can be added until usage is below the limit.",
      listed_occupations: "The occupations you list stay on your profile. No more can be added until usage is below the limit.",
      workforce_listings: "Your listings stay. No more can be added until usage is below the limit.",
      active_requirements: "Open requirements stay open. No more can be published or reopened until usage is below the limit.",
    },
  },
  pastDue: {
    paymentFailedOn: (date: string) => `Payment failed on <time>${date}</time>.`,
    graceEnded: "The grace period has ended. Update your payment method now.",
    updateBefore: (date: string) => `Update your payment method before <time>${date}</time> to keep your plan.`,
    updatePaymentMethod: "Update payment method",
  },
};

export const billingPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-page.lt"),
  ar: () => import("./billing-page.ar"),
  pl: () => import("./billing-page.pl"),
  cs: () => import("./billing-page.cs"),
  de: () => import("./billing-page.de"),
});

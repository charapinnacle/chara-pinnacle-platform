import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-actions.lt";
import ar from "#translations/company/billing-actions.ar";
import pl from "#translations/company/billing-actions.pl";
import cs from "#translations/company/billing-actions.cs";
import de from "#translations/company/billing-actions.de";

// What the billing actions answer when the checkout, the portal or the identifier is refused, by the reason the billing
// function or the database gives; paymentsUnavailable also heads the notice where a plan or a boost cannot be paid yet.
export const en = {
  reasons: {
    organization_suspended: "This organisation is suspended, so it cannot start a subscription.",
    unknown_plan: "This plan cannot be bought online.",
    plan_not_sold: "This plan cannot be bought online.",
    plan_not_for_org_type: "This plan is for another type of company. Choose one of the plans on your billing page.",
    terms_not_published: "The Subscription and Billing Terms are not available yet. Try again later.",
    terms_version_mismatch: "The Subscription and Billing Terms changed. Reload this page to read the current version.",
    trial_changed: "The free trial that applies to your company changed. Read the updated terms above, accept them again and continue.",
    already_subscribed: "Your organisation already has a subscription. Use Manage billing to change it.",
    no_customer: "There is no billing account to manage yet.",
    portal_not_configured:
      "Managing billing online is not available for your type of company yet. Contact us to change or cancel your plan.",
  },
  chooseBillingCountry: "Choose the billing country.",
  checkVatId: "Check the VAT ID.",
  checkRegistrationNumber: "Check the company registration number.",
  identifierRequired: "Enter a VAT ID or a company registration number.",
  identifierLocked: "The identifier cannot be changed once a payment has been started for the company.",
  identifierSuspended: "This organisation is suspended, so its identifier cannot be changed.",
  checkIdentifier: "Check the identifier.",
  identifierNotSaved: "We could not save the identifier. Try again.",
  billingFailure: "We could not start the checkout. Nothing was charged. Try again.",
  paymentsUnavailable: "Online payment is not available yet.",
};

export const billingActionsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-actions.lt"),
  ar: () => import("./billing-actions.ar"),
  pl: () => import("./billing-actions.pl"),
  cs: () => import("./billing-actions.cs"),
  de: () => import("./billing-actions.de"),
});

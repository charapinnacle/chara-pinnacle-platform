import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/plan-pages.lt";
import ar from "#translations/admin/plan-pages.ar";
import pl from "#translations/admin/plan-pages.pl";
import cs from "#translations/admin/plan-pages.cs";
import de from "#translations/admin/plan-pages.de";

// The pages of the plan editor (FR-R2) as the server renders them: the plan list, the history of a plan, the limit
// overrides, and the refusals of the saves. The dialogs are in plans.ts, the names of limits and features in
// plan-catalogue.ts.
export const en = {
  plansIntro:
    "Changes apply at once to every organisation on the plan and are recorded with the old and new values and your reason. A new price applies to new subscriptions; existing subscribers keep their price until they are moved at the payment provider.",
  tabs: { plans: "Plans", overrides: "Overrides" },
  noPlans: "No plans",
  noPlansDescription: "The plan rows are loaded by the reference seed.",
  sections: { employer: "Employers", recruitment_company: "Recruitment companies", staffing_company: "Staffing companies" },
  noPlansFor: { employer: "No plans for employers", recruitment_company: "No plans for recruitment companies", staffing_company: "No plans for staffing companies" },
  plansFor: { employer: "Plans for employers", recruitment_company: "Plans for recruitment companies", staffing_company: "Plans for staffing companies" },
  planColumns: {
    plan: "Plan",
    price: "Price",
    visibility: "Visibility",
    trialDays: "Trial days",
    contactSales: "Contact sales",
    limits: "Limits",
    features: "Features",
    actions: "Actions",
  },
  history: (name: string, code: string) => `History<sr> of ${name} (${code})</sr>`,
  historyTitle: "Plan history",
  historyOf: (name: string) => `History of ${name}`,
  historyIntro: (code: string) => `Plan code <code>${code}</code>. Newest change first.`,
  noChanges: "No changes recorded",
  noChangesDescription: "Changes to this plan appear here, newest first.",
  changesOf: (code: string) => `Changes of ${code}, newest first`,
  historyColumns: { time: "Time", administrator: "Administrator", field: "Field", oldValue: "Old value", newValue: "New value", reason: "Reason" },
  migration: "Migration",
  noneRecorded: "None recorded",
  notSet: "Not set",
  none: "None",
  removed: "Removed",
  existingRow: "Existing row",
  created: "Created",
  fieldNames: {
    name: "Name",
    is_public: "Visibility",
    trial_days: "Trial days",
    price_minor: "Price",
    contact_sales: "Contact sales",
    provider_price_ref: "Provider price",
    provider_product_ref: "Provider product",
  },
  providerReferences: "Provider references",
  plan: "Plan",
  overridesTitle: "Limit overrides",
  overridesIntro: "An override replaces one plan limit of an organisation on an Enterprise plan until the start of its expiry day.",
  overrides: "Overrides",
  noOverrides: "No limit overrides",
  noOverridesDescription: "An override replaces one plan limit of an Enterprise organisation until its expiry.",
  overrideColumns: {
    organisation: "Organisation",
    limit: "Limit",
    value: "Value",
    planLimit: "Plan limit",
    expires: "Expires",
    reason: "Reason",
    actions: "Actions",
  },
  noExpiry: "No expiry",
  expired: "Expired",
  setOverride: "Set an override",
  setOverrideDescription: "For an organisation on an Enterprise plan. Saving a limit that has an override replaces it.",
  noEnterprise: "No organisation is on an Enterprise plan",
  errors: {
    reason: "Give a reason of 10 to 500 characters.",
    paidOnlyPublic: "Only a paid plan can be public",
    limitValue: "A limit must be a whole number from 0 to 1,000,000.",
    planGone: "This plan no longer exists.",
    unknownLimit: "A limit does not apply to this plan.",
    unknownFeature: "A feature does not apply to this plan.",
    conflict: "Someone changed this plan after the page was loaded. Nothing was saved. Reload the page and try again.",
    priceFailure: "The payment provider could not create the new price. Nothing was changed. Try again later.",
    freePlan: "A free plan stays free. Nothing was changed.",
    notSynced: "This plan is not set up at the payment provider yet. Nothing was changed.",
    priceRef: "This plan's price is held at the payment provider, which did not create a new price. Nothing was changed.",
    enterpriseOnly: "Only an organisation on an Enterprise plan can get an override",
    limitNotForOrganisation: "This limit does not apply to this organisation",
    organisationGone: "This organisation no longer exists",
    overrideGone: "This override was already removed.",
  },
};

export const planPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./plan-pages.lt"),
  ar: () => import("./plan-pages.ar"),
  pl: () => import("./plan-pages.pl"),
  cs: () => import("./plan-pages.cs"),
  de: () => import("./plan-pages.de"),
});

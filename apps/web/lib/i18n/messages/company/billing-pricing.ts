import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-pricing.lt";
import ar from "#translations/company/billing-pricing.ar";
import pl from "#translations/company/billing-pricing.pl";
import cs from "#translations/company/billing-pricing.cs";
import de from "#translations/company/billing-pricing.de";

// The plan cards of the pricing pages: the limits and features a plan lists, its price from and after the trial, the
// link of a card and the note for a person who cannot buy. Lithuanian, Arabic, Polish and Czech list a limit as a label
// and its figure, so that no counted noun changes its case.
export const en = {
  from: (price: string) => `From ${price}`,
  thenPrice: (price: string, per: string) => `Then ${price} ${per} excl. VAT.`,
  limits: {
    activeJobs: (count: number) => `${count} ${plural("en", count, { one: "active vacancy", other: "active vacancies" })}`,
    members: (count: number) => `${count} ${plural("en", count, { one: "team member", other: "team members" })}`,
    activeRequirements: (count: number) =>
      `${count} ${plural("en", count, { one: "active workforce requirement", other: "active workforce requirements" })}`,
    partnerInvitations: (count: number) =>
      `${count} ${plural("en", count, { one: "partner invitation per requirement", other: "partner invitations per requirement" })}`,
    markets: (count: number) => `${count} ${plural("en", count, { one: "country", other: "countries" })} served`,
    unlimitedMarkets: "Unlimited countries served",
    occupations: (count: number) => `${count} ${plural("en", count, { one: "occupation", other: "occupations" })}`,
    unlimitedOccupations: "Unlimited occupations",
    workforceListings: (count: number) => `${count} ${plural("en", count, { one: "workforce listing", other: "workforce listings" })}`,
    unlimitedWorkforceListings: "Unlimited workforce listings",
    jobOrderResponses: (count: number) =>
      `${count} ${plural("en", count, { one: "job order response", other: "job order responses" })} per month`,
    unlimitedJobOrderResponses: "Unlimited job order responses per month",
    workforceRequestResponses: (count: number) =>
      `${count} ${plural("en", count, { one: "response to workforce requests", other: "responses to workforce requests" })} per month`,
    unlimitedWorkforceRequestResponses: "Unlimited responses to workforce requests per month",
    candidateSubmissions: (count: number) =>
      `${count} ${plural("en", count, { one: "candidate submission", other: "candidate submissions" })} per month`,
    unlimitedCandidateSubmissions: "Unlimited candidate submissions per month",
  },
  features: {
    shortlisting: "Shortlisting of applicants",
    csv_export: "CSV export of the applicant list",
    advanced_partner_search: "Advanced partner search filters",
    available_workforce_search: "Available workforce search",
    chara_match: "CHARA Match",
    job_order_access: "Job order access",
    employer_discovery: "Find employers by destination and industry",
    advanced_employer_discovery: "Find employers by occupation and size, with saved searches",
  },
  contactSales: (plan: string) => `Contact sales about ${plan}`,
  signUpFor: (plan: string) => `Sign up for ${plan}`,
  choose: (plan: string) => `Choose ${plan}`,
  plansForCompanies: "Plans are for companies. Workers never pay.",
  plansForEmployers: "Plans are for employers. Workers never pay.",
  ownerManages: "The owner or an admin of your organisation manages its plan.",
  finishSetup: "Finish setting up your account to choose a plan.",
  continueSetup: "Continue setting up",
};

export const billingPricingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-pricing.lt"),
  ar: () => import("./billing-pricing.ar"),
  pl: () => import("./billing-pricing.pl"),
  cs: () => import("./billing-pricing.cs"),
  de: () => import("./billing-pricing.de"),
});

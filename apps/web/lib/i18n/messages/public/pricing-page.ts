import { BRAND_NAME } from "@/lib/brand";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/pricing-page.lt";
import ar from "#translations/public/pricing-page.ar";
import pl from "#translations/public/pricing-page.pl";
import cs from "#translations/public/pricing-page.cs";
import de from "#translations/public/pricing-page.de";

const B = BRAND_NAME;

// The pricing page around the plan cards. A link to a legal document is named by its title from
// navigationMessages().documents, passed in as document.
export const en = {
  title: `Choose how you want to grow on ${B}`,
  workers: "Workers",
  alwaysFree: "Always free",
  workersNeverPay: "Workers never pay to create a profile, search vacancies or apply.",
  workerFeatures: ["Worker profile", "CHARA Passport", "Search jobs", "Apply", "Save jobs", "Manage applications"],
  createWorkerProfile: "Create worker profile",
  companies: "Companies",
  types: {
    employer: { tab: "Employers", list: "Employer plans" },
    recruitment_company: { tab: "Recruitment companies", list: "Recruitment company plans" },
    staffing_company: { tab: "Staffing companies", list: "Staffing company plans" },
  },
  tabsLabel: "Plans by type of company",
  unavailableTitle: "Pricing is currently unavailable",
  unavailableText: "Contact us for the current plans and prices.",
  startHiring: "Start hiring",
  createCompanyAccount: "Create a company account",
  contactUs: "Contact us",
  goodToKnow: "Good to know",
  freeVacancies: (count: number) =>
    `Every employer publishes ${plural("en", count, { one: "its first vacancy", other: `its first ${count} vacancies` })} free. Publishing more needs a paid plan.`,
  pricesExcludeVat: "All prices exclude VAT.",
  paidPlanNotVerified: "A paid plan does not make an organisation verified or move its vacancies up in search results.",
  partnerPlans:
    "A paid plan does not make a recruitment or staffing company verified or move it up in the partner directories. The plans for companies have one free trial for each legal entity, whatever the type of company.",
  subscriptionTerms: (document: string) => `The terms of a subscription are in the <link>${document}</link>.`,
};

export const pricingPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./pricing-page.lt"),
  ar: () => import("./pricing-page.ar"),
  pl: () => import("./pricing-page.pl"),
  cs: () => import("./pricing-page.cs"),
  de: () => import("./pricing-page.de"),
});

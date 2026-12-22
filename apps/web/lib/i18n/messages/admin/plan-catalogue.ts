import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/plan-catalogue.lt";
import ar from "#translations/admin/plan-catalogue.ar";
import pl from "#translations/admin/plan-catalogue.pl";
import cs from "#translations/admin/plan-catalogue.cs";
import de from "#translations/admin/plan-catalogue.de";

// The names of the plan limits and features of billing.limit_keys and billing.feature_keys, by key. English pages read the
// catalogue row itself; the English here is the text the translations follow. A key a later migration adds without a
// translation here keeps the English label of its row.
export const en = {
  limits: {
    active_jobs: "Open vacancies",
    members: "Team members",
    messages_per_month: "Messages per month",
    active_requirements: "Active workforce requirements",
    partner_invitations_per_requirement: "Partner invitations per requirement",
    markets: "Countries served",
    listed_occupations: "Occupations listed",
    workforce_listings: "Workforce listings",
    job_order_responses_per_month: "Job order responses per month",
    candidate_submissions_per_month: "Candidate submissions per month",
  },
  features: {
    shortlisting: "Shortlisting",
    csv_export: "Applicant export",
    available_workforce_search: "Available workforce search",
    advanced_partner_search: "Advanced partner search",
    multi_country_requirements: "Multi-country requirements",
    worker_search: "Worker search",
    advanced_worker_search: "Advanced worker search",
    analytics_advanced: "Advanced analytics",
    job_order_access: "Job order access",
    employer_discovery: "Employer discovery",
    advanced_employer_discovery: "Advanced employer discovery",
    analytics_basic: "Basic analytics",
    analytics_enterprise: "Enterprise analytics",
    chara_match: "CHARA Match",
  },
};

export const planCatalogueMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./plan-catalogue.lt"),
  ar: () => import("./plan-catalogue.ar"),
  pl: () => import("./plan-catalogue.pl"),
  cs: () => import("./plan-catalogue.cs"),
  de: () => import("./plan-catalogue.de"),
});

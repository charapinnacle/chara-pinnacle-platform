import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./plan-catalogue";

export default {
  limits: {
    active_jobs: "Offene Stellen",
    members: "Teammitglieder",
    messages_per_month: "Nachrichten pro Monat",
    active_requirements: "Aktive Personalbedarfe",
    partner_invitations_per_requirement: "Partnereinladungen pro Bedarf",
    markets: "Betreute Länder",
    listed_occupations: "Aufgeführte Berufe",
    workforce_listings: "Personalangebote",
    job_order_responses_per_month: "Angebote auf Personalaufträge pro Monat",
    candidate_submissions_per_month: "Kandidatenvorschläge pro Monat",
  },
  features: {
    shortlisting: "Vorauswahl",
    csv_export: "Bewerberexport",
    available_workforce_search: "Suche nach verfügbaren Arbeitskräften",
    advanced_partner_search: "Erweiterte Partnersuche",
    multi_country_requirements: "Länderübergreifende Bedarfe",
    worker_search: "Suche nach Arbeitskräften",
    advanced_worker_search: "Erweiterte Suche nach Arbeitskräften",
    analytics_advanced: "Erweiterte Analysen",
    job_order_access: "Zugang zu Personalaufträgen",
    employer_discovery: "Arbeitgebersuche",
    advanced_employer_discovery: "Erweiterte Arbeitgebersuche",
    analytics_basic: "Basisanalysen",
    analytics_enterprise: "Enterprise-Analysen",
    chara_match: "CHARA Match",
  },
} satisfies Translation<typeof en>;

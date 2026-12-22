import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./plan-catalogue";

export default {
  limits: {
    active_jobs: "Otwarte oferty pracy",
    members: "Członkowie zespołu",
    messages_per_month: "Wiadomości miesięcznie",
    active_requirements: "Aktywne zapotrzebowania kadrowe",
    partner_invitations_per_requirement: "Zaproszenia partnerów na jedno zapotrzebowanie",
    markets: "Obsługiwane kraje",
    listed_occupations: "Wymienione zawody",
    workforce_listings: "Ogłoszenia kadrowe",
    job_order_responses_per_month: "Odpowiedzi na zlecenia rekrutacyjne miesięcznie",
    candidate_submissions_per_month: "Zgłoszenia kandydatów miesięcznie",
  },
  features: {
    shortlisting: "Lista wybranych kandydatów",
    csv_export: "Eksport kandydatów",
    available_workforce_search: "Wyszukiwanie dostępnej kadry",
    advanced_partner_search: "Zaawansowane wyszukiwanie partnerów",
    multi_country_requirements: "Zapotrzebowania w wielu krajach",
    worker_search: "Wyszukiwanie pracowników",
    advanced_worker_search: "Zaawansowane wyszukiwanie pracowników",
    analytics_advanced: "Zaawansowana analityka",
    job_order_access: "Dostęp do zleceń rekrutacyjnych",
    employer_discovery: "Wyszukiwanie pracodawców",
    advanced_employer_discovery: "Zaawansowane wyszukiwanie pracodawców",
    analytics_basic: "Podstawowa analityka",
    analytics_enterprise: "Analityka Enterprise",
    chara_match: "CHARA Match",
  },
} satisfies Translation<typeof en>;

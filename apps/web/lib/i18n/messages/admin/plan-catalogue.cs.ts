import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./plan-catalogue";

export default {
  limits: {
    active_jobs: "Otevřené nabídky práce",
    members: "Členové týmu",
    messages_per_month: "Zprávy za měsíc",
    active_requirements: "Aktivní požadavky na pracovní sílu",
    partner_invitations_per_requirement: "Pozvánky partnerů na jeden požadavek",
    markets: "Obsluhované země",
    listed_occupations: "Uvedené profese",
    workforce_listings: "Nabídky pracovní síly",
    job_order_responses_per_month: "Nabídky na náborové zakázky za měsíc",
    candidate_submissions_per_month: "Předložení kandidátů za měsíc",
  },
  features: {
    shortlisting: "Užší výběr",
    csv_export: "Export uchazečů",
    available_workforce_search: "Vyhledávání dostupné pracovní síly",
    advanced_partner_search: "Rozšířené vyhledávání partnerů",
    multi_country_requirements: "Požadavky pro více zemí",
    worker_search: "Vyhledávání pracovníků",
    advanced_worker_search: "Rozšířené vyhledávání pracovníků",
    analytics_advanced: "Rozšířená analytika",
    job_order_access: "Přístup k náborovým zakázkám",
    employer_discovery: "Vyhledávání zaměstnavatelů",
    advanced_employer_discovery: "Rozšířené vyhledávání zaměstnavatelů",
    analytics_basic: "Základní analytika",
    analytics_enterprise: "Analytika Enterprise",
    chara_match: "CHARA Match",
  },
} satisfies Translation<typeof en>;

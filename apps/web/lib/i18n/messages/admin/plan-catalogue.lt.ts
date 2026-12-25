import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./plan-catalogue";

export default {
  limits: {
    active_jobs: "Aktyvūs darbo skelbimai",
    members: "Komandos nariai",
    messages_per_month: "Žinutės per mėnesį",
    active_requirements: "Aktyvūs darbo jėgos poreikiai",
    partner_invitations_per_requirement: "Partnerių kvietimai vienam poreikiui",
    markets: "Aptarnaujamos šalys",
    listed_occupations: "Nurodytos profesijos",
    workforce_listings: "Darbo jėgos skelbimai",
    job_order_responses_per_month: "Atsakymai į darbo užsakymus per mėnesį",
    candidate_submissions_per_month: "Kandidatų pateikimai per mėnesį",
  },
  features: {
    shortlisting: "Trumpasis sąrašas",
    csv_export: "Kandidatų eksportas",
    available_workforce_search: "Prieinamos darbo jėgos paieška",
    advanced_partner_search: "Išplėstinė partnerių paieška",
    multi_country_requirements: "Kelių šalių poreikiai",
    worker_search: "Darbuotojų paieška",
    advanced_worker_search: "Išplėstinė darbuotojų paieška",
    analytics_advanced: "Išplėstinė analitika",
    job_order_access: "Prieiga prie darbo užsakymų",
    employer_discovery: "Darbdavių paieška",
    advanced_employer_discovery: "Išplėstinė darbdavių paieška",
    analytics_basic: "Pagrindinė analitika",
    analytics_enterprise: "Enterprise analitika",
    chara_match: "CHARA Match",
  },
} satisfies Translation<typeof en>;

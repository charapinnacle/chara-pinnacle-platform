import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention-policies";

export default {
  document_access_log: {
    label: "Protokol přístupů k dokumentům",
    description: "Dny, po které se uchovává záznam o tom, kdo otevřel dokument kandidáta.",
  },
  notifications: {
    label: "Oznámení",
    description: "Dny, po které se oznámení a záznam o jeho e-mailu uchovávají od vytvoření.",
  },
  billing_provider_events: {
    label: "Události poskytovatele plateb",
    description: "Dny, po které se uchovávají zprávy přijaté od poskytovatele plateb.",
  },
  security_events: {
    label: "Bezpečnostní události",
    description: "Dny, po které se uchovává bezpečnostní událost, například odmítnutý požadavek.",
  },
  audit_log: {
    label: "Auditní protokol",
    description: "Dny, po které se uchovává auditní záznam: šest let zákonné archivace, mění se pouze schválenou migrací.",
  },
  organization_invitations: {
    label: "Pozvánky do společnosti",
    description: "Dny, po které se pozvánka uchovává po přijetí nebo vypršení.",
  },
  deleted_worker_documents: {
    label: "Smazané dokumenty kandidátů",
    description: "Dny, po které se uchovává záznam o dokumentu smazaném kandidátem poté, co jeho soubor zmizel.",
  },
  login_failures: {
    label: "Počítadla neúspěšných přihlášení",
    description: "Dny, po které se počítadlo neúspěšných přihlášení uchovává od posledního neúspěchu.",
  },
  cron_job_run_details: {
    label: "Historie plánovače",
    description: "Dny, po které se uchovává historie naplánovaných úloh.",
  },
  account_ops_archive: {
    label: "Neúspěšné úlohy účtů",
    description: "Dny, po které se neúspěšná úloha účtu uchovává ke kontrole.",
  },
  closed_reports: {
    label: "Uzavřená nahlášení",
    description: "Dny, po které se nahlášení uchovává po vyřízení nebo zamítnutí.",
  },
  inactive_worker_data: {
    label: "Neaktivní účty kandidátů",
    description: "Dny bez aktivity, po kterých je účet kandidáta navržen ke smazání: mění se pouze schválenou migrací.",
  },
  saved_jobs: {
    label: "Uložené nabídky práce",
    description: "Dny, po které se uložená nabídka uchovává po uzavření, obsazení nebo smazání nabídky.",
  },
  conversations: {
    label: "Konverzace",
    description: "Dny, po které se konverzace se zprávami uchovává od poslední zprávy (24 měsíců, rozhodnutí 5.4). Konverzace se zprávou, ke které existuje otevřené nahlášení, čeká na jeho vyřízení.",
  },
  partner_responses: {
    label: "Nabídky partnerů",
    description: "Dny, po které se nabídka partnera s verzemi a podpůrnými dokumenty uchovává po uzavření nebo naplnění požadavku.",
  },
  candidate_submissions: {
    label: "Předložení kandidátů",
    description: "Dny, po které se předložení kandidáta se sdílením CHARA Passport a historií uchovává po uzavření nebo naplnění požadavku, nebo po stažení, odmítnutí či vypršení.",
  },
  closed_requirements: {
    label: "Uzavřené požadavky",
    description: "Dny, po které se požadavek na pracovní sílu s pozvánkami, nabídkami a předloženími uchovává po uzavření nebo naplnění.",
  },
  contact_requests: {
    label: "Žádosti o kontakt",
    description: "Dny, po které se žádost o kontakt uchovává po přijetí, stažení nebo vypršení, nebo od odeslání, dokud čeká. Přijatá žádost zůstává, dokud zůstává její konverzace. Nikdy méně než dny, po které se společnost nesmí znovu ozvat.",
  },
  licence_evidence: {
    label: "Nahrazené doklady o licenci",
    description: "Dny, po které se soubor dokladu o licenci uchovává po nahrazení nebo odebrání záznamu.",
  },
  partner_document_access_log: {
    label: "Protokol přístupů k dokladům o licenci",
    description: "Dny, po které se uchovává záznam o tom, kdo otevřel doklady o licenci partnera.",
  },
  profile_view_events: {
    label: "Události zobrazení profilu",
    description: "Dny, po které se uchovává záznam, že společnost zobrazila profil partnera. Zobrazují se pouze denní počty z něj vytvořené.",
  },
  org_analytics: {
    label: "Analytika společností",
    description: "Dny, po které se uchovávají denní počty analytiky společností, například zobrazení profilu.",
  },
  partner_searches: {
    label: "Statistiky vyhledávání partnerů",
    description: "Dny, po které se uchovává záznam o vyhledávání partnerů (použité filtry, cílová země, počet výsledků; nic osobního).",
  },
  closed_appeals: {
    label: "Rozhodnutá odvolání",
    description: "Dny, po které se rozhodnuté odvolání proti rozhodnutí moderování (důvody, výsledek a odůvodnění) uchovává po rozhodnutí.",
  },
  data_exports: {
    label: "Exporty dat",
    description: "Dny, po které lze kopii dat uživatele stáhnout od jejího připravení; poté se soubor i žádost smažou.",
  },
  job_order_metrics: {
    label: "Statistiky náborových zakázek",
    description: "Dny, po které se uchovává týdenní záznam o partnerech používajících náborové zakázky a o odmítnutých nabídkách (počty na společnost; nic osobního).",
  },
  worker_search_log: {
    label: "Protokol vyhledávání v „Najít pracovníky“",
    description: "Dny, po které se uchovává záznam o vyhledávání v „Najít pracovníky“ (organizace, uživatel, názvy použitých filtrů a počet výsledků; žádné údaje pracovníků).",
  },
  contact_request_declines: {
    label: "Odmítnuté žádosti o kontakt",
    description: "Dny, po které se odmítnutá žádost o kontakt uchovává od odpovědi pracovníka. Nikdy méně než dny, po které se společnost nesmí znovu ozvat.",
  },
  saved_worker_cards: {
    label: "Uložené karty z „Najít pracovníky“",
    description: "Dny, po které se karta uložená organizací uchovává poté, co ji pracovník přestal zobrazovat v „Najít pracovníky“, počítáno od uložení nebo od skrytí karty pracovníkem, podle toho, co nastalo později.",
  },
  match_runs: {
    label: "Spuštění CHARA Match",
    description: "Dny, po které se uchovává spuštění CHARA Match zaměstnavatele (na co se ptal, souhrn a shody s odůvodněním).",
  },
} satisfies Translation<typeof en>;

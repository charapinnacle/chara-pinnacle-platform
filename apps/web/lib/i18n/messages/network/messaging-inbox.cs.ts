import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-inbox";

export default {
  messages: "Zprávy",
  conversation: "Konverzace",
  workerDescription: "Vaše konverzace se zaměstnavateli, od nejnovější zprávy.",
  organizationDescription: "Konverzace vaší organizace, od nejnovější zprávy. Čtou je a píší do nich všichni členové.",
  filterLabel: "Filtrovat podle kontextu",
  all: "Vše",
  filters: {
    application: "Žádosti",
    candidate_submission: "Předložení kandidátů",
    requirement_invitation: "Pozvánky",
    partner_response: "Nabídky",
    contact_request: "Žádosti o kontakt",
    inquiry: "Dotazy",
    partner_inquiry: "Dotazy partnerů",
  },
  emptyFilter: {
    application: "Žádné konverzace o žádostech",
    candidate_submission: "Žádné konverzace o předložení kandidátů",
    requirement_invitation: "Žádné konverzace o pozvánkách",
    partner_response: "Žádné konverzace o nabídkách",
    contact_request: "Žádné konverzace o žádostech o kontakt",
    inquiry: "Žádné konverzace o dotazech",
    partner_inquiry: "Žádné konverzace o dotazech partnerů",
  },
  noMore: "Žádné další konverzace",
  backToNewest: "Zpět na nejnovější konverzace",
  showAll: "Zobrazit všechny konverzace",
  noneYet: "Zatím žádné konverzace",
  start: {
    worker:
      "Konverzace začne, když vám zaměstnavatel napíše k některé z vašich žádostí nebo k předložení, které jste schválili, nebo když mu odtud napíšete vy.",
    employer:
      "Konverzace začne, když váš tým nebo druhá strana zvolí „Napsat“ u žádosti, schváleného předložení kandidátů, přijaté pozvánky nebo nabídky.",
    partner:
      "Konverzace začne, když váš tým nebo zaměstnavatel zvolí „Napsat“ u pozvánky, kterou jste přijali, nebo nabídky, kterou jste odeslali, nebo když společnost pošle dotaz.",
  },
  older: "Starší konverzace",
  submitCandidate: "Předložit kandidáta",
  reportFee: "Nahlásit požadavek na poplatek",
} satisfies Translation<typeof en>;

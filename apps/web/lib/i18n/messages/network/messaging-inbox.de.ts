import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-inbox";

export default {
  messages: "Nachrichten",
  conversation: "Unterhaltung",
  workerDescription: "Ihre Unterhaltungen mit Arbeitgebern, neueste Nachricht zuerst.",
  organizationDescription: "Die Unterhaltungen Ihrer Organisation, neueste Nachricht zuerst. Alle Mitglieder lesen und schreiben sie.",
  filterLabel: "Nach Kontext filtern",
  all: "Alle",
  filters: {
    application: "Bewerbungen",
    candidate_submission: "Kandidatenvorschläge",
    requirement_invitation: "Einladungen",
    partner_response: "Angebote",
    contact_request: "Kontaktanfragen",
    inquiry: "Anfragen",
    partner_inquiry: "Partneranfragen",
  },
  emptyFilter: {
    application: "Keine Unterhaltungen zu Bewerbungen",
    candidate_submission: "Keine Unterhaltungen zu Kandidatenvorschlägen",
    requirement_invitation: "Keine Unterhaltungen zu Einladungen",
    partner_response: "Keine Unterhaltungen zu Angeboten",
    contact_request: "Keine Unterhaltungen zu Kontaktanfragen",
    inquiry: "Keine Unterhaltungen zu Anfragen",
    partner_inquiry: "Keine Unterhaltungen zu Partneranfragen",
  },
  noMore: "Keine weiteren Unterhaltungen",
  backToNewest: "Zurück zu den neuesten Unterhaltungen",
  showAll: "Alle Unterhaltungen anzeigen",
  noneYet: "Noch keine Unterhaltungen",
  start: {
    worker:
      "Eine Unterhaltung beginnt, wenn ein Arbeitgeber Ihnen zu einer Ihrer Bewerbungen oder einem von Ihnen freigegebenen Kandidatenvorschlag schreibt oder wenn Sie ihm von dort aus schreiben.",
    employer:
      "Eine Unterhaltung beginnt, wenn Ihr Team oder die andere Seite bei einer Bewerbung, einem freigegebenen Kandidatenvorschlag, einer angenommenen Einladung oder einem Angebot „Nachricht“ wählt.",
    partner:
      "Eine Unterhaltung beginnt, wenn Ihr Team oder der Arbeitgeber bei einer von Ihnen angenommenen Einladung oder einem gesendeten Angebot „Nachricht“ wählt oder wenn ein Unternehmen eine Anfrage sendet.",
  },
  older: "Ältere Unterhaltungen",
  submitCandidate: "Kandidat vorschlagen",
  reportFee: "Gebührenforderung melden",
} satisfies Translation<typeof en>;

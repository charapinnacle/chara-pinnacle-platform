import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-present";

export default {
  contexts: {
    application: "Bewerbung",
    candidate_submission: "Kandidatenvorschlag",
    requirement_invitation: "Einladung",
    partner_response: "Angebot",
    contact_request: "Kontaktanfrage",
    inquiry: "Anfrage",
    partner_inquiry: "Partneranfrage",
  },
  contextLinks: {
    application: "Bewerbung öffnen",
    candidate_submission: "Kandidatenvorschlag öffnen",
    requirement_invitation: "Bedarf öffnen",
    partner_response: "Angebot öffnen",
    contact_request: "Kontaktanfrage öffnen",
    inquiry: "Anfrage öffnen",
    partner_inquiry: "Anfrage öffnen",
  },
  openInvitation: "Einladung öffnen",
  readOnly: {
    closedTitle: "Diese Unterhaltung ist für neue Nachrichten geschlossen",
    blockedByMeTitle: "Sie haben diese Unterhaltung blockiert",
    blockedByMeNext: "Keine Seite kann Nachrichten senden, bis Sie die Blockierung aufheben. Der Verlauf bleibt erhalten.",
    blockedNext: "Ein Teilnehmer hat sie geschlossen. Sie können den Verlauf weiterhin lesen.",
    suspendedTitle: "Keine neuen Nachrichten, solange eine Organisation in dieser Unterhaltung gesperrt ist",
    suspendedNext: "Nachrichten können wieder gesendet werden, sobald die Organisation wieder freigeschaltet ist. Der Verlauf bleibt erhalten.",
    workerClosedNext:
      "Sie haben sich zurückgezogen oder Ihr Konto geschlossen. Bewerben Sie sich erneut, um mit dem Arbeitgeber zu sprechen. Der Verlauf bleibt erhalten.",
    organizationClosedNext: "Der Bewerber hat sich zurückgezogen oder sein Konto geschlossen. Sie können den Verlauf weiterhin lesen.",
  },
  you: "Sie",
  deletedUser: "Gelöschter Nutzer",
  formerMember: "Ehemaliges Mitglied",
} satisfies Translation<typeof en>;

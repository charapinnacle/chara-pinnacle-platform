import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./report-decision";

export default {
  words: {
    in_review: { open: "Als in Prüfung markieren", title: "Meldung in Prüfung nehmen", confirm: "Als in Prüfung markieren", done: "Die Meldung ist in Prüfung" },
    actioned: {
      open: "Als erledigt markieren",
      title: "Meldung als erledigt markieren",
      confirm: "Als erledigt markieren",
      done: "Die Meldung ist als erledigt markiert",
    },
    dismissed: { open: "Abweisen", title: "Meldung abweisen", confirm: "Meldung abweisen", done: "Die Meldung ist abgewiesen" },
    hide: { open: "Ausblenden", title: "Ausblenden", confirm: "Ausblenden", done: "Ausgeblendet. Die Meldung ist erledigt" },
    hide_in_effect: {
      open: "Ausblenden (bereits ausgeblendet)",
      title: "Meldung schließen: bereits ausgeblendet",
      confirm: "Als erledigt schließen",
      done: "Die Meldung ist erledigt. Der Inhalt war bereits ausgeblendet",
    },
    suspend_organization: {
      open: "Organisation sperren",
      title: "Organisation sperren",
      confirm: "Organisation sperren",
      done: "Die Organisation ist gesperrt. Die Meldung ist erledigt",
    },
    suspend_in_effect: {
      open: "Organisation sperren (bereits gesperrt)",
      title: "Meldung schließen: bereits gesperrt",
      confirm: "Als erledigt schließen",
      done: "Die Meldung ist erledigt. Die Organisation war bereits gesperrt",
    },
    dismiss: { open: "Abweisen", title: "Meldung abweisen", confirm: "Meldung abweisen", done: "Die Meldung ist abgewiesen" },
  },
  inReviewAudience: "Dieser Text wird im Audit-Protokoll gespeichert; die meldende Person liest ihn nicht.",
  affectedAudience: "Dieser Text wird dem Inhaber und den Administratoren der Organisation mit dem Hinweis auf den Widerspruch gesendet.",
  reporterReads: (reference: string) => `Die meldende Person liest ihn mit dem Ergebnis unter Meine Meldungen (${reference}).`,
  reporterVisitor: "Die meldende Person hat kein Konto, daher wird der Text nur gespeichert.",
  reasonHint: (counter: string) => `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet.`,
  reason: "Grund",
  statementOfReasons: "Begründung",
  note: "Notiz",
  organisation: "Organisation",
  failure: "Die Entscheidung wurde nicht gespeichert",
  reported: {
    message: {
      intro:
        "Nur der Administrator für Vertrauen und Sicherheit, der diese Meldung in Prüfung genommen hat, kann die Nachricht und die zehn Nachrichten um sie herum lesen. Jedes Öffnen wird protokolliert.",
      button: "Gemeldete Nachricht anzeigen",
      heading: "Die gemeldete Nachricht in ihrer Unterhaltung",
      marker: "Gemeldete Nachricht",
    },
    contact_request: {
      intro:
        "Nur der Administrator für Vertrauen und Sicherheit, der diese Meldung in Prüfung genommen hat, kann die Kontaktanfrage lesen. Jedes Öffnen wird protokolliert.",
      button: "Gemeldete Kontaktanfrage anzeigen",
      heading: "Die gemeldete Kontaktanfrage",
      marker: "Gemeldete Kontaktanfrage",
    },
  },
  openFailure: "Konnte nicht geöffnet werden",
  candidate: "Kandidat",
  formerMember: (organization: string) => `Ehemaliges Mitglied, ${organization}`,
  member: (name: string, organization: string) => `${name}, ${organization}`,
  memberOf: (organization: string) => `Ein Mitglied von ${organization}`,
  fileFailure: "Die Datei konnte nicht geöffnet werden",
  fileOpening: "Die Datei wird geöffnet",
  open: "Öffnen",
} satisfies Translation<typeof en>;

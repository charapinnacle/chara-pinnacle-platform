import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention-policies";

export default {
  document_access_log: {
    label: "Dokumentzugriffsprotokoll",
    description: "Tage, die ein Eintrag darüber, wer ein Kandidatendokument geöffnet hat, aufbewahrt wird.",
  },
  notifications: {
    label: "Benachrichtigungen",
    description: "Tage, die eine Benachrichtigung und ihr E-Mail-Eintrag nach ihrer Erstellung aufbewahrt werden.",
  },
  billing_provider_events: {
    label: "Ereignisse des Zahlungsanbieters",
    description: "Tage, die vom Zahlungsanbieter empfangene Nachrichten aufbewahrt werden.",
  },
  security_events: {
    label: "Sicherheitsereignisse",
    description: "Tage, die ein Sicherheitsereignis, etwa eine abgelehnte Anfrage, aufbewahrt wird.",
  },
  audit_log: {
    label: "Audit-Protokoll",
    description: "Tage, die ein Audit-Eintrag aufbewahrt wird: sechs Jahre gesetzliche Aufbewahrung, nur durch eine geprüfte Migration änderbar.",
  },
  organization_invitations: {
    label: "Unternehmenseinladungen",
    description: "Tage, die eine Einladung nach Annahme oder Ablauf aufbewahrt wird.",
  },
  deleted_worker_documents: {
    label: "Gelöschte Kandidatendokumente",
    description: "Tage, die der Eintrag eines von einem Kandidaten gelöschten Dokuments aufbewahrt wird, nachdem die Datei entfernt wurde.",
  },
  login_failures: {
    label: "Zähler fehlgeschlagener Anmeldungen",
    description: "Tage, die ein Zähler fehlgeschlagener Anmeldungen nach dem letzten Fehlschlag aufbewahrt wird.",
  },
  cron_job_run_details: {
    label: "Verlauf des Schedulers",
    description: "Tage, die der Verlauf der geplanten Jobs aufbewahrt wird.",
  },
  account_ops_archive: {
    label: "Fehlgeschlagene Kontojobs",
    description: "Tage, die ein fehlgeschlagener Kontojob zur Prüfung aufbewahrt wird.",
  },
  closed_reports: {
    label: "Geschlossene Meldungen",
    description: "Tage, die eine Meldung aufbewahrt wird, nachdem sie bearbeitet oder verworfen wurde.",
  },
  inactive_worker_data: {
    label: "Inaktive Kandidatenkonten",
    description: "Tage ohne Aktivität, nach denen ein Kandidatenkonto zur Löschung vorgesehen wird: nur durch eine geprüfte Migration änderbar.",
  },
  saved_jobs: {
    label: "Gespeicherte Stellen",
    description: "Tage, die eine gespeicherte Stelle aufbewahrt wird, nachdem die Stelle geschlossen, besetzt oder gelöscht wurde.",
  },
  conversations: {
    label: "Unterhaltungen",
    description: "Tage, die eine Unterhaltung mit ihren Nachrichten nach der letzten Nachricht aufbewahrt wird (24 Monate, Entscheidung 5.4). Eine Unterhaltung mit einer Nachricht, zu der eine offene Meldung besteht, wartet auf die Meldung.",
  },
  partner_responses: {
    label: "Partnerangebote",
    description: "Tage, die ein Partnerangebot mit seinen Versionen und Belegen aufbewahrt wird, nachdem sein Bedarf geschlossen oder erfüllt wurde.",
  },
  candidate_submissions: {
    label: "Kandidatenvorschläge",
    description: "Tage, die ein Kandidatenvorschlag mit der Freigabe seines CHARA Passport und seinem Verlauf aufbewahrt wird, nachdem sein Bedarf geschlossen oder erfüllt wurde oder nachdem er zurückgezogen, abgelehnt oder abgelaufen ist.",
  },
  closed_requirements: {
    label: "Geschlossene Bedarfe",
    description: "Tage, die ein Personalbedarf mit seinen Einladungen, Angeboten und Vorschlägen aufbewahrt wird, nachdem er geschlossen oder erfüllt wurde.",
  },
  contact_requests: {
    label: "Kontaktanfragen",
    description: "Tage, die eine Kontaktanfrage nach Annahme, Rücknahme oder Ablauf aufbewahrt wird, oder ab dem Versand, solange sie offen ist. Eine angenommene Anfrage bleibt, solange ihre Unterhaltung besteht. Nie weniger als die Tage, in denen das Unternehmen nicht erneut anfragen darf.",
  },
  licence_evidence: {
    label: "Ersetzte Lizenznachweise",
    description: "Tage, die eine Lizenznachweisdatei aufbewahrt wird, nachdem sie ersetzt oder ihr Eintrag entfernt wurde.",
  },
  partner_document_access_log: {
    label: "Zugriffsprotokoll für Lizenznachweise",
    description: "Tage, die ein Eintrag darüber, wer die Lizenznachweise eines Partners geöffnet hat, aufbewahrt wird.",
  },
  profile_view_events: {
    label: "Profilaufrufe",
    description: "Tage, die der Eintrag aufbewahrt wird, dass ein Unternehmen ein Partnerprofil angesehen hat. Angezeigt werden nur die daraus gebildeten Tageszahlen.",
  },
  org_analytics: {
    label: "Unternehmensanalysen",
    description: "Tage, die die Tageszahlen der Unternehmensanalysen, etwa Profilaufrufe, aufbewahrt werden.",
  },
  partner_searches: {
    label: "Statistik der Partnersuche",
    description: "Tage, die der Eintrag einer Partnersuche (verwendete Filter, Zielland, Anzahl der Ergebnisse; nichts Personenbezogenes) aufbewahrt wird.",
  },
  closed_appeals: {
    label: "Entschiedene Widersprüche",
    description: "Tage, die ein entschiedener Widerspruch gegen eine Moderationsentscheidung (Begründung, Ergebnis und Gründe) nach der Entscheidung aufbewahrt wird.",
  },
  data_exports: {
    label: "Datenexporte",
    description: "Tage, die eine Kopie der Daten eines Nutzers nach der Bereitstellung herunterladbar bleibt; danach werden Datei und Anfrage gelöscht.",
  },
  job_order_metrics: {
    label: "Statistik der Personalaufträge",
    description: "Tage, die der wöchentliche Eintrag über Partner, die Personalaufträge nutzen, und über abgelehnte Angebote (Zahlen je Unternehmen; nichts Personenbezogenes) aufbewahrt wird.",
  },
  worker_search_log: {
    label: "Suchprotokoll von „Arbeitskräfte finden“",
    description: "Tage, die der Eintrag einer Suche in „Arbeitskräfte finden“ (Organisation, Nutzer, Namen der verwendeten Filter und Anzahl der Ergebnisse; keine Daten von Arbeitskräften) aufbewahrt wird.",
  },
  contact_request_declines: {
    label: "Abgelehnte Kontaktanfragen",
    description: "Tage, die eine abgelehnte Kontaktanfrage nach der Antwort der Arbeitskraft aufbewahrt wird. Nie weniger als die Tage, in denen das Unternehmen nicht erneut anfragen darf.",
  },
  saved_worker_cards: {
    label: "Gespeicherte Karten aus „Arbeitskräfte finden“",
    description: "Tage, die eine von einer Organisation gespeicherte Karte aufbewahrt wird, sobald die Arbeitskraft sie nicht mehr in „Arbeitskräfte finden“ zeigt, gezählt ab dem Speichern oder ab dem Ausblenden durch die Arbeitskraft, je nachdem, was später ist.",
  },
  match_runs: {
    label: "Durchläufe von CHARA Match",
    description: "Tage, die ein Durchlauf von CHARA Match eines Arbeitgebers (Anfrage, Zusammenfassung und Treffer mit Begründung) aufbewahrt wird.",
  },
} satisfies Translation<typeof en>;

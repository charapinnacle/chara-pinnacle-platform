import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-refusals";

export default {
  fields: { first_name: "Vorname", last_name: "Nachname", current_country: "Aktuelles Land", occupation_id: "Beruf" },
  fieldsInSentence: { first_name: "Ihren Vornamen", last_name: "Ihren Nachnamen", current_country: "Ihr aktuelles Land", occupation_id: "Ihren Beruf" },
  addField: {
    first_name: "Vornamen hinzufügen",
    last_name: "Nachnamen hinzufügen",
    current_country: "Aktuelles Land hinzufügen",
    occupation_id: "Beruf hinzufügen",
  },
  completePassport: "Vervollständigen Sie Ihren CHARA Passport, bevor Sie sich bewerben.",
  openPassport: "CHARA Passport öffnen",
  addFields: (fields: string) => `Tragen Sie ${fields} in Ihren CHARA Passport ein, bevor Sie sich bewerben.`,
  rateLimitedLater: "Sie haben in kurzer Zeit viele Bewerbungen gesendet. Versuchen Sie es später erneut.",
  rateLimitedIn: (inMinutes: string) => `Sie haben in kurzer Zeit viele Bewerbungen gesendet. Versuchen Sie es ${inMinutes} erneut.`,
  documentNotFound: "Eines der ausgewählten Dokumente ist nicht mehr verfügbar. Laden Sie die Seite neu und wählen Sie erneut.",
  notCandidate: "Nur ein aktives Bewerberkonto kann sich bewerben.",
  accountInactive: "Ihr Konto wird geschlossen, daher können Sie sich nicht bewerben. Brechen Sie die Schließung in Ihren Einstellungen ab, um sich wieder zu bewerben.",
  goToSettings: "Zu den Einstellungen",
  directHiringBlocked:
    "Direkte Einstellungen aus Ihrem Land in das Land dieser Stelle sind nicht erlaubt, daher können Sie sich nicht direkt bewerben. Ein lizenzierter Vermittlungspartner kann Ihnen helfen.",
  coverNoteTooLong: "Ihr Anschreiben ist zu lang. Kürzen Sie es und senden Sie es erneut.",
  tooManyDocuments: "Sie haben zu viele Dokumente ausgewählt. Wählen Sie weniger aus und senden Sie erneut.",
  fault: (reference: string) => `Bewerbungen sind vorübergehend nicht möglich. Bitte versuchen Sie es später erneut. Referenz: ${reference}.`,
  notFound: "Diese Bewerbung wurde nicht gefunden.",
  notWithdrawable: "Diese Bewerbung kann nicht mehr zurückgezogen werden. Laden Sie die Seite neu, um ihre Phase zu sehen.",
  notSavable: "Diese Stelle kann nicht mehr gespeichert werden.",
  onlyCandidatesSave: "Nur Bewerber können Stellen speichern.",
} satisfies Translation<typeof en>;

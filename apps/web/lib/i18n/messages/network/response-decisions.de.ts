import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-decisions";

export default {
  verbs: { shortlisted: "In die engere Auswahl", selected: "Auswählen", declined: "Ablehnen" },
  verbWithPartner: {
    shortlisted: (partner: string) => `${partner} in die engere Auswahl nehmen`,
    selected: (partner: string) => `${partner} auswählen`,
    declined: (partner: string) => `${partner} ablehnen`,
  },
  titles: {
    shortlisted: (partner: string) => `${partner} in die engere Auswahl nehmen?`,
    selected: (partner: string) => `${partner} auswählen?`,
    declined: (partner: string) => `Das Angebot von ${partner} ablehnen?`,
  },
  done: { shortlisted: "Angebot in der engeren Auswahl", selected: "Partner ausgewählt", declined: "Angebot abgelehnt" },
  confirm: {
    shortlisted: (partner: string) =>
      `${partner} erfährt, dass Sie das Angebot in die engere Auswahl genommen haben, und sieht den Namen Ihres Unternehmens. Sie können es später auswählen oder ablehnen.`,
    selected: (partner: string) =>
      `${partner} erfährt, dass Sie das Unternehmen ausgewählt haben, und kann dann Kandidaten für diesen Bedarf vorschlagen. Eine Auswahl ist endgültig.`,
    declined: (partner: string) => `${partner} erfährt, dass Sie das Angebot abgelehnt haben. Eine Ablehnung ist endgültig.`,
  },
  notAPartyAgreement: `${BRAND_NAME} ist weder Partei Ihrer Vereinbarung noch einer Zahlung mit diesem Partner.`,
  allowSubmissions: "Kandidatenvorschläge erlauben",
  closeSubmissions: "Kandidatenvorschläge schließen",
  allowSubmissionsFrom: (partner: string) => `Kandidatenvorschläge von ${partner} erlauben`,
  closeSubmissionsFor: (partner: string) => `Kandidatenvorschläge für ${partner} schließen`,
  submissionsAllowed: "Kandidatenvorschläge erlaubt",
  submissionsClosed: "Kandidatenvorschläge geschlossen",
  submissionsNotChanged: "Die Kandidatenvorschläge wurden nicht geändert",
  decisionNotSaved: "Die Entscheidung wurde nicht gespeichert",
  noteLabel: "Notiz an den Partner",
  noteDescription: (count: string) => `Optional. Nur der Partner sieht diese Notiz. ${count}.`,
  cancel: "Abbrechen",
  withdraw: "Angebot zurückziehen",
  withdrawTitle: "Dieses Angebot zurückziehen?",
  withdrawText:
    "Der Arbeitgeber sieht, dass Sie es zurückgezogen haben. Das ist endgültig: Das Angebot zählt weiterhin zu den Angeboten dieses Monats, und Ihr Unternehmen kann zu diesem Personalauftrag kein neues Angebot abgeben.",
  reasonLabel: "Grund (optional)",
  reasonDescription: (count: string) => `Der Arbeitgeber liest den Grund. ${count}.`,
  notWithdrawn: "Das Angebot wurde nicht zurückgezogen",
  withdrawn: "Angebot zurückgezogen",
  toleranceHeading: "Wie viele Arbeitskräfte Partner anbieten dürfen",
  toleranceText: (maximum: number) =>
    `Partner können derzeit bis zu ${formatCount(maximum, "de")} ${plural("de", maximum, { one: "Arbeitskraft", other: "Arbeitskräfte" })} anbieten. Erlauben Sie ein paar Prozent mehr als benötigt, wenn ein Partner zusätzliche Arbeitskräfte anbieten soll, um Ausfälle auszugleichen.`,
  toleranceLabel: "Prozent über der benötigten Zahl an Arbeitskräften",
  toleranceDescription: "Eine ganze Zahl von 0 bis 100.",
  saveTolerance: "Toleranz speichern",
  toleranceNotSaved: "Die Toleranz wurde nicht gespeichert",
  toleranceSaved: "Toleranz gespeichert",
  nothingChanged: "Nichts geändert",
  eligibilityNotChecked: "Es konnte nicht geprüft werden, ob Ihr Unternehmen ein Angebot abgeben kann",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-forms";

export default {
  cancel: "Abbrechen",
  messageOptional: "Nachricht (optional)",
  invite: {
    button: "Zur Stelle einladen",
    buttonLabel: (worker: string) => `Zur Stelle einladen: ${worker}`,
    title: "Zur Bewerbung auf eine Stelle einladen",
    failure: "Die Einladung wurde nicht gesendet",
    sentTitle: "Einladung gesendet",
    sentDescription: "Die Arbeitskraft kann sich aus der Unterhaltung heraus bewerben.",
    intro: "Die Arbeitskraft sieht die Stelle mit einer Schaltfläche zum Bewerben. Die Bewerbung läuft wie bei jeder Stelle: Die Arbeitskraft wählt, was sie teilt.",
    vacancy: "Stelle",
    vacancyPlaceholder: "Offene Stelle auswählen",
    submit: "Einladung senden",
  },
  inquiry: {
    button: "Anfrage senden",
    to: (partner: string) => ` an ${partner}`,
    title: (partner: string) => `Anfrage an ${partner} senden`,
    failure: "Die Anfrage wurde nicht gesendet",
    sentTitle: "Anfrage gesendet",
    sentDescription: (partner: string) => `${partner} kann in der Unterhaltung antworten.`,
    openConversation: (partner: string) => `Unterhaltung mit ${partner} öffnen`,
    intro: (partner: string, sender: string) =>
      `${partner} sieht den Namen „${sender}“ und Ihre Anfrage und antwortet in einer Unterhaltung. Eine Anfrage zählt als eine Nachricht Ihres Tarifs.`,
    yourInquiry: "Ihre Anfrage",
    submit: "Anfrage senden",
  },
  workforce: {
    button: "Arbeitskräfte anfragen",
    from: (partner: string) => ` bei ${partner}`,
    title: (partner: string) => `Arbeitskräfte bei ${partner} anfragen`,
    failure: "Die Arbeitskräfteanfrage wurde nicht gesendet",
    sentTitle: "Arbeitskräfteanfrage gesendet",
    sentDescription: "Ein Bedarfsentwurf wurde erstellt. Vervollständigen und veröffentlichen Sie ihn, damit der Partner ein Angebot abgeben kann.",
    intro: (partner: string) =>
      `${partner} wird zu einem privaten Bedarfsentwurf mit diesen Angaben eingeladen und sieht den Namen Ihrer Organisation. ${partner} kann in der Unterhaltung antworten und gibt ein Angebot ab, sobald Sie den Bedarf veröffentlichen.`,
    occupation: "Beruf",
    occupationPlaceholder: "Beruf auswählen",
    noOccupation: "Kein passender Beruf",
    quantity: "Anzahl der Arbeitskräfte",
    destination: "Land des Einsatzes",
    destinationPlaceholder: "Land auswählen",
    noCountry: "Kein passendes Land",
    city: "Stadt oder Region",
    cityPlaceholder: "Stadt oder Region eingeben",
    noSuggestion: "Kein Vorschlag",
    startDate: "Startdatum",
    submit: "Anfrage senden",
  },
} satisfies Translation<typeof en>;

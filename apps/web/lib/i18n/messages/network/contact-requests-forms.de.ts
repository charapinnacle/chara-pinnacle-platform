import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-forms";

export default {
  cancel: "Abbrechen",
  answer: {
    accept: "Annehmen",
    acceptLabel: (organization: string) => `Kontaktanfrage von ${organization} annehmen`,
    decline: "Ablehnen",
    declineLabel: (organization: string) => `Kontaktanfrage von ${organization} ablehnen`,
    declineTitle: (organization: string) => `Anfrage von ${organization} ablehnen?`,
    declineBody: (organization: string) =>
      `${organization} sieht, dass Sie abgelehnt haben, ohne Begründung, und kann Sie 90 Tage lang nicht erneut kontaktieren. Es wird nichts über Sie geteilt.`,
    declineRequest: "Anfrage ablehnen",
    notAccepted: "Die Anfrage wurde nicht angenommen",
    notDeclined: "Die Anfrage wurde nicht abgelehnt",
    accepted: (organization: string) => `Sie haben die Anfrage von ${organization} angenommen`,
    declined: "Anfrage abgelehnt",
  },
  send: {
    button: "Kontaktanfrage senden",
    buttonLabel: (card: string) => `Kontaktanfrage senden: ${card}`,
    title: "Kontaktanfrage senden",
    failure: "Die Kontaktanfrage wurde nicht gesendet",
    sentTitle: "Kontaktanfrage gesendet",
    sentFull: "Die Arbeitskraft entscheidet, ob sie annimmt.",
    sentCard: "Die Arbeitskraft entscheidet, ob sie Ihnen ihren Namen mitteilt.",
    introFull: "Die Arbeitskraft sieht den Namen Ihrer Organisation und Ihre Nachricht. Wenn sie annimmt, beginnt eine Unterhaltung mit ihr.",
    introCard:
      "Die Arbeitskraft sieht den Namen Ihrer Organisation und Ihre Nachricht. Ihr Name wird Ihnen nur mitgeteilt, wenn sie annimmt, und Dokumente nur, wenn sie sich später bewirbt oder sie teilt.",
    message: "Nachricht an die Arbeitskraft",
    vacancy: "Zur Bewerbung auf eine Stelle einladen (optional)",
    noVacancy: "Keine Stelle",
    submit: "Anfrage senden",
  },
  withdraw: {
    button: "Anfrage zurückziehen",
    buttonLabel: (card: string) => `Kontaktanfrage zurückziehen: ${card}`,
    title: "Kontaktanfrage zurückziehen?",
    failure: "Die Anfrage wurde nicht zurückgezogen",
    withdrawn: "Kontaktanfrage zurückgezogen",
  },
  validation: {
    messageRequired: "Schreiben Sie der Arbeitskraft eine kurze Nachricht.",
    messageTooLong: (max: number) => `Eine Nachricht hat höchstens ${formatCount(max, "de")} Zeichen.`,
    noControlCharacters: "Entfernen Sie die Sonderzeichen.",
  },
  loadErrors: {
    worker: "Ihre Kontaktanfragen konnten nicht geladen werden",
    organization: "Die Kontaktanfragen konnten nicht geladen werden",
  },
} satisfies Translation<typeof en>;

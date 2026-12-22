import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-typed-messages";

export default {
  kinds: {
    inquiry: "Anfrage",
    request_workforce: "Arbeitskräfteanfrage",
    invite_to_job: "Einladung zur Bewerbung",
    submit_candidate: "Kandidatenvorschlag",
  },
  chips: {
    notAppliedYet: "Noch nicht beworben",
    waiting: "Wartet auf Antwort",
    answered: "Beantwortet",
    declined: "Abgelehnt",
    applied: "Beworben",
    responded: "Angebot abgegeben",
    accepted: "Angenommen",
  },
  declineLabels: {
    inquiry: "Anfrage ablehnen",
    request_workforce: "Arbeitskräfteanfrage ablehnen",
    invite_to_job: "Einladung zur Bewerbung ablehnen",
    submit_candidate: "Kandidatenvorschlag ablehnen",
  },
  declineConsequences: {
    inquiry: "Das Unternehmen, das die Anfrage gesendet hat, sieht „Abgelehnt“, ohne Begründung. Dies kann nicht rückgängig gemacht werden.",
    request_workforce:
      "Der Arbeitgeber sieht „Abgelehnt“, ohne Begründung, und Ihre Einladung zu seinem Bedarf wird ebenfalls abgelehnt. Dies kann nicht rückgängig gemacht werden.",
    invite_to_job: "Das Unternehmen sieht „Abgelehnt“, ohne Begründung. Dies kann nicht rückgängig gemacht werden.",
    submit_candidate: "Der Partner sieht „Abgelehnt“, ohne Begründung. Dies kann nicht rückgängig gemacht werden.",
  },
  noLongerOpen: "Für diese Stelle werden keine Bewerbungen mehr angenommen",
  thisVacancy: "diese Stelle",
  applyTo: (vacancy: string) => `Auf <vacancy>${vacancy}</vacancy> bewerben`,
  from: (date: string) => `Ab ${date}`,
  confirmTitle: (label: string) => `${label}?`,
  cancel: "Abbrechen",
  decline: "Ablehnen",
  declined: "Abgelehnt",
  declineFailure: "Die Antwort wurde nicht gespeichert",
} satisfies Translation<typeof en>;

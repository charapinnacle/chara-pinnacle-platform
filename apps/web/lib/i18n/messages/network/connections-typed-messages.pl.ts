import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-typed-messages";

export default {
  kinds: {
    inquiry: "Zapytanie",
    request_workforce: "Prośba o pracowników",
    invite_to_job: "Zaproszenie do aplikowania",
    submit_candidate: "Zgłoszenie kandydatów",
  },
  chips: {
    notAppliedYet: "Jeszcze nie aplikowano",
    waiting: "Czeka na odpowiedź",
    answered: "Udzielono odpowiedzi",
    declined: "Odrzucono",
    applied: "Aplikowano",
    responded: "Złożono odpowiedź",
    accepted: "Zaakceptowano",
  },
  declineLabels: {
    inquiry: "Odrzuć zapytanie",
    request_workforce: "Odrzuć prośbę o pracowników",
    invite_to_job: "Odrzuć zaproszenie do aplikowania",
    submit_candidate: "Odrzuć zgłoszenie kandydatów",
  },
  declineConsequences: {
    inquiry: "Firma, która wysłała zapytanie, zobaczy status „Odrzucono” bez podania powodu. Tego nie można cofnąć.",
    request_workforce:
      "Pracodawca zobaczy status „Odrzucono” bez podania powodu, a twoje zaproszenie do jego zapotrzebowania również zostanie odrzucone. Tego nie można cofnąć.",
    invite_to_job: "Firma zobaczy status „Odrzucono” bez podania powodu. Tego nie można cofnąć.",
    submit_candidate: "Partner zobaczy status „Odrzucono” bez podania powodu. Tego nie można cofnąć.",
  },
  noLongerOpen: "Ta oferta pracy nie przyjmuje już aplikacji",
  thisVacancy: "ta oferta pracy",
  applyTo: (vacancy: string) => `Aplikuj: <vacancy>${vacancy}</vacancy>`,
  from: (date: string) => `Od ${date}`,
  confirmTitle: (label: string) => `${label}?`,
  cancel: "Anuluj",
  decline: "Odrzuć",
  declined: "Odrzucono",
  declineFailure: "Nie zapisano odpowiedzi",
} satisfies Translation<typeof en>;

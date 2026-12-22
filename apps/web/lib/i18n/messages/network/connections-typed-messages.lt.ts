import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-typed-messages";

export default {
  kinds: {
    inquiry: "Užklausa",
    request_workforce: "Darbuotojų prašymas",
    invite_to_job: "Kvietimas teikti paraišką",
    submit_candidate: "Kandidatų pateikimas",
  },
  chips: {
    notAppliedYet: "Paraiška dar nepateikta",
    waiting: "Laukiama atsakymo",
    answered: "Atsakyta",
    declined: "Atmesta",
    applied: "Paraiška pateikta",
    responded: "Pateiktas atsakymas",
    accepted: "Priimta",
  },
  declineLabels: {
    inquiry: "Atmesti užklausą",
    request_workforce: "Atmesti darbuotojų prašymą",
    invite_to_job: "Atmesti kvietimą teikti paraišką",
    submit_candidate: "Atmesti kandidatų pateikimą",
  },
  declineConsequences: {
    inquiry: "Užklausą atsiuntusi įmonė matys būseną „Atmesta“ be priežasties. To atšaukti negalima.",
    request_workforce:
      "Darbdavys matys būseną „Atmesta“ be priežasties, o jūsų kvietimas į jo poreikį taip pat bus atmestas. To atšaukti negalima.",
    invite_to_job: "Įmonė matys būseną „Atmesta“ be priežasties. To atšaukti negalima.",
    submit_candidate: "Partneris matys būseną „Atmesta“ be priežasties. To atšaukti negalima.",
  },
  noLongerOpen: "Šis darbo skelbimas nebepriima paraiškų",
  thisVacancy: "šis darbo skelbimas",
  applyTo: (vacancy: string) => `Teikti paraišką: <vacancy>${vacancy}</vacancy>`,
  from: (date: string) => `Nuo ${date}`,
  confirmTitle: (label: string) => `${label}?`,
  cancel: "Atšaukti",
  decline: "Atmesti",
  declined: "Atmesta",
  declineFailure: "Atsakymas neišsaugotas",
} satisfies Translation<typeof en>;

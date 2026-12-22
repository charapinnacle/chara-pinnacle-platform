import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-typed-messages";

export default {
  kinds: {
    inquiry: "Dotaz",
    request_workforce: "Žádost o pracovníky",
    invite_to_job: "Pozvánka k podání žádosti",
    submit_candidate: "Předložení kandidátů",
  },
  chips: {
    notAppliedYet: "Zatím bez žádosti",
    waiting: "Čeká na odpověď",
    answered: "Zodpovězeno",
    declined: "Odmítnuto",
    applied: "Žádost podána",
    responded: "Nabídka podána",
    accepted: "Přijato",
  },
  declineLabels: {
    inquiry: "Odmítnout dotaz",
    request_workforce: "Odmítnout žádost o pracovníky",
    invite_to_job: "Odmítnout pozvánku k podání žádosti",
    submit_candidate: "Odmítnout předložení kandidátů",
  },
  declineConsequences: {
    inquiry: "Společnost, která dotaz poslala, uvidí stav „Odmítnuto“ bez uvedení důvodu. Tuto akci nelze vrátit.",
    request_workforce:
      "Zaměstnavatel uvidí stav „Odmítnuto“ bez uvedení důvodu a vaše pozvánka k jeho požadavku bude rovněž odmítnuta. Tuto akci nelze vrátit.",
    invite_to_job: "Společnost uvidí stav „Odmítnuto“ bez uvedení důvodu. Tuto akci nelze vrátit.",
    submit_candidate: "Partner uvidí stav „Odmítnuto“ bez uvedení důvodu. Tuto akci nelze vrátit.",
  },
  noLongerOpen: "Tato nabídka práce již nepřijímá žádosti",
  thisVacancy: "tato nabídka práce",
  applyTo: (vacancy: string) => `Podat žádost: <vacancy>${vacancy}</vacancy>`,
  from: (date: string) => `Od ${date}`,
  confirmTitle: (label: string) => `${label}?`,
  cancel: "Zrušit",
  decline: "Odmítnout",
  declined: "Odmítnuto",
  declineFailure: "Odpověď nebyla uložena",
} satisfies Translation<typeof en>;

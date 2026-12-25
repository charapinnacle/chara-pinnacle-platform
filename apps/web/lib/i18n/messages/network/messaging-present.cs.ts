import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-present";

export default {
  contexts: {
    application: "Žádost",
    candidate_submission: "Předložení kandidátů",
    requirement_invitation: "Pozvánka",
    partner_response: "Nabídka",
    contact_request: "Žádost o kontakt",
    inquiry: "Dotaz",
    partner_inquiry: "Dotaz partnera",
  },
  contextLinks: {
    application: "Otevřít žádost",
    candidate_submission: "Otevřít předložení kandidátů",
    requirement_invitation: "Otevřít požadavek",
    partner_response: "Otevřít nabídku",
    contact_request: "Otevřít žádost o kontakt",
    inquiry: "Otevřít dotaz",
    partner_inquiry: "Otevřít dotaz",
  },
  openInvitation: "Otevřít pozvánku",
  readOnly: {
    closedTitle: "Tato konverzace je uzavřena pro nové zprávy",
    blockedByMeTitle: "Tuto konverzaci jste zablokovali",
    blockedByMeNext: "Žádná strana nemůže posílat zprávy, dokud ji neodblokujete. Historie zůstává zde.",
    blockedNext: "Uzavřel ji jeden z účastníků. Historii si můžete dál číst.",
    suspendedTitle: "Žádné nové zprávy, dokud je organizace v této konverzaci pozastavena",
    suspendedNext: "Zprávy bude možné znovu posílat, až bude organizace obnovena. Historie zůstává zde.",
    workerClosedNext:
      "Odstoupili jste nebo jste zrušili svůj účet. Chcete-li mluvit se zaměstnavatelem, podejte žádost znovu. Historie zůstává zde.",
    organizationClosedNext: "Uchazeč odstoupil nebo zrušil svůj účet. Historii si můžete dál číst.",
  },
  you: "Vy",
  deletedUser: "Smazaný uživatel",
  formerMember: "Bývalý člen",
} satisfies Translation<typeof en>;

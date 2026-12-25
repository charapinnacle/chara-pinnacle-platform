import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-connections";

export default {
  matching: {
    fewerThan: {
      employer: (count: number) => `Pracovníci odpovídající vašim požadavkům: méně než ${formatCount(count, "cs")}.`,
      partner: (count: number) => `Pracovníci odpovídající profesím a zemím, které obsluhujete: méně než ${formatCount(count, "cs")}.`,
    },
    none: {
      employer:
        "Vašim otevřeným požadavkům a nabídkám práce zatím neodpovídá žádný viditelný pracovník. Zkuste ve vyhledávání pracovníků jiné filtry.",
      partner: "Profesím a zemím, které obsluhujete, zatím neodpovídá žádný viditelný pracovník. Zkuste ve vyhledávání pracovníků jiné filtry.",
    },
    count: {
      employer: (count: number) => `Pracovníci, kteří se rozhodli být viditelní a odpovídají vašim požadavkům: ${formatCount(count, "cs")}.`,
      partner: (count: number) =>
        `Pracovníci, kteří se rozhodli být viditelní a odpovídají profesím a zemím, které obsluhujete: ${formatCount(count, "cs")}.`,
    },
  },
  unavailable: {
    feature_not_in_plan: "Vyhledávání pracovníků je součástí placených tarifů.",
    not_listed: "Vyhledávání pracovníků se zpřístupní, jakmile bude vaše společnost schválena a zařazena do adresáře.",
    profile_hidden: "Vyhledávání pracovníků je nedostupné, dokud náš tým skrývá váš profil.",
    organization_suspended: "Vyhledávání pracovníků je nedostupné, dokud je vaše organizace pozastavena.",
  },
  matchingWorkers: "Odpovídající pracovníci",
  upgradeYourPlan: "Přejděte na vyšší tarif",
  askOwnerToUpgrade: "Požádejte vlastníka nebo správce vaší společnosti o přechod na vyšší tarif.",
  visibleWorkersWhoMatch: "Viditelní odpovídající pracovníci",
  findWorkers: "Najít pracovníky",
  unreadMessages: "Nepřečtené zprávy",
  ownersReadAfterCheck: "Vlastníci a správci čtou zprávy společnosti po dvoufázovém ověření.",
  noUnread: "Žádné nepřečtené zprávy. Konverzace začínají u žádostí, pozvánek, nabídek a dotazů.",
  openMessages: "Otevřít zprávy",
  readUnreadOne: "Přečíst nepřečtenou zprávu",
  readUnreadMany: "Přečíst nepřečtené zprávy",
  inquiriesAndRequests: "Dotazy a žádosti o pracovní sílu",
  sendInquiry: "Dotaz nebo žádost o pracovní sílu pošlete z profilu partnera.",
  findPartners: "Najít partnery",
  waitingForPartner: "Čeká na odpověď partnera",
  answeredByPartner: "Partner odpověděl",
  readPartnersAnswers: "Přečíst odpovědi partnerů",
  seeConversations: "Zobrazit konverzace",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-tracking";

export default {
  title: "Pozvánky",
  requirementsCrumb: "Požadavky na pracovní sílu",
  intro: (title: string) =>
    `Náborové společnosti a agentury práce pozvané k požadavku „${title}“, od nejnovějších. Každý pozvaný partner vidí požadavek a název vaší společnosti a pozvánku přijme, nebo odmítne.`,
  introNotOpen: "Partnery lze zvát, dokud je požadavek otevřený.",
  noneInvited: "Zatím nebyli pozváni žádní partneři",
  noneInvitedDescription: "Zvěte náborové společnosti a agentury práce z adresáře, z profilu partnera nebo z návrhů pro tento požadavek.",
  findPartners: "Najít partnery",
  suggestedPartners: "Navržení partneři",
  invitedPartners: "Pozvaní partneři",
  dates: {
    invited: (date: string) => `Pozváno: <time>${date}</time>`,
    seen: (date: string) => `Zobrazeno: <time>${date}</time>`,
    answered: (date: string) => `Zodpovězeno: <time>${date}</time>`,
    responded: (date: string) => `Nabídka podána: <time>${date}</time>`,
    withdrawn: (date: string) => `Staženo: <time>${date}</time>`,
    expired: (date: string) => `Vypršelo: <time>${date}</time>`,
  },
  seeResponse: "Zobrazit nabídku",
  seeResponseOf: (name: string) => `Zobrazit nabídku partnera ${name}`,
  reason: (reason: string) => `Důvod: ${reason}`,
  noReason: "Důvod nebyl uveden.",
  sources: {
    suggestions: "Pozváno z návrhů",
    directory: "Pozváno z adresáře",
    profile: "Pozváno z profilu partnera",
    saved: "Pozváno z vašich uložených partnerů",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. Kritéria splněná v době pozvání: ${criteria}.`,
  criteriaSeparator: "; ",
  criteria: {
    industry: "působí ve vašem odvětví",
    recruitment_type: "nabízí typ náboru, který potřebujete",
    capacity: "aktuálně uvedený počet pracovníků pokrývá vaši potřebu pro každou profesi",
    available_before_start: "do vašeho data nástupu je pro každou profesi k dispozici dost pracovníků",
  },
  follow: "Sledujte každého pozvaného partnera: zda pozvánku viděl, přijal, nebo odmítl.",
  seeInvitations: "Zobrazit pozvánky",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `Využité pozvánky ve vašem tarifu ${plan}: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}.`,
  usedOnYourPlan: (used: number, limit: number) => `Využité pozvánky ve vašem tarifu: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}.`,
  makeRoom: "Stažením pozvánky, na kterou ještě nepřišla nabídka, uvolníte místo.",
} satisfies Translation<typeof en>;

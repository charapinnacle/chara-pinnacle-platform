import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-tracking";

export default {
  title: "Kvietimai",
  requirementsCrumb: "Darbo jėgos poreikiai",
  intro: (title: string) =>
    `Įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, pakviestos į poreikį „${title}“, naujausios viršuje. Kiekvienas pakviestas partneris mato poreikį ir jūsų įmonės pavadinimą bei priima arba atmeta kvietimą.`,
  introNotOpen: "Partnerius galima kviesti, kol poreikis atviras.",
  noneInvited: "Partnerių dar nepakviesta",
  noneInvitedDescription: "Kvieskite įdarbinimo agentūras ir laikinojo įdarbinimo įmones iš katalogo, partnerio profilio arba šiam poreikiui siūlomų partnerių.",
  findPartners: "Rasti partnerių",
  suggestedPartners: "Siūlomi partneriai",
  invitedPartners: "Pakviesti partneriai",
  dates: {
    invited: (date: string) => `Pakviesta: <time>${date}</time>`,
    seen: (date: string) => `Peržiūrėta: <time>${date}</time>`,
    answered: (date: string) => `Atsakyta: <time>${date}</time>`,
    responded: (date: string) => `Atsakymas pateiktas: <time>${date}</time>`,
    withdrawn: (date: string) => `Atsiimta: <time>${date}</time>`,
    expired: (date: string) => `Baigė galioti: <time>${date}</time>`,
  },
  seeResponse: "Peržiūrėti atsakymą",
  seeResponseOf: (name: string) => `Peržiūrėti partnerio ${name} atsakymą`,
  reason: (reason: string) => `Priežastis: ${reason}`,
  noReason: "Priežastis nenurodyta.",
  sources: {
    suggestions: "Pakviesta iš pasiūlymų",
    directory: "Pakviesta iš katalogo",
    profile: "Pakviesta iš partnerio profilio",
    saved: "Pakviesta iš jūsų išsaugotų partnerių",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. Tuomet atitikti kriterijai: ${criteria}.`,
  criteriaSeparator: "; ",
  criteria: {
    industry: "dirba jūsų pramonės šakoje",
    recruitment_type: "siūlo jums reikalingą įdarbinimo tipą",
    capacity: "šiuo metu nurodytas darbuotojų skaičius kiekvienai profesijai atitinka jūsų poreikį",
    available_before_start: "iki jūsų pradžios datos kiekvienai profesijai yra pakankamai darbuotojų",
  },
  follow: "Stebėkite kiekvieną pakviestą partnerį: ar jis peržiūrėjo, priėmė ar atmetė kvietimą.",
  seeInvitations: "Peržiūrėti kvietimus",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `Panaudota kvietimų pagal jūsų planą „${plan}“: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}.`,
  usedOnYourPlan: (used: number, limit: number) => `Panaudota kvietimų pagal jūsų planą: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}.`,
  makeRoom: "Atsiėmus kvietimą, į kurį dar negautas atsakymas, atsiranda vietos.",
} satisfies Translation<typeof en>;

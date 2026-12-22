import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { en } from "./invitation-inbox";

export default {
  title: "Kvietimai",
  description:
    "Darbo jėgos poreikiai, į kuriuos darbdaviai pakvietė jūsų įmonę, naujausi viršuje. Atidarykite poreikį, kad jį perskaitytumėte ir priimtumėte arba atmestumėte kvietimą.",
  filterByStatus: "Filtruoti pagal būseną",
  all: "Visi",
  noneWithStatus: (status: string) => `Kvietimų su šia būsena nėra: ${status}`,
  showAll: "Rodyti visus kvietimus",
  noneYet: "Kvietimų dar nėra",
  noneYetDescription:
    "Darbdaviai kviečia sąraše esančias įdarbinimo agentūras ir laikinojo įdarbinimo įmones į savo darbo jėgos poreikius. Gavus kvietimą, jūsų savininkams ir administratoriams pranešama el. paštu.",
  pageGone: "Tokio puslapio nebėra, todėl rodomi naujausi kvietimai.",
  shown: (count: number) => `Rodoma kvietimų: ${formatCount(count, "lt")}`,
  shownMore: (count: number) => `Rodoma kvietimų: ${formatCount(count, "lt")}, daugiau kitame puslapyje`,
  starts: (date: string) => `Pradžia: <time>${date}</time>`,
  invited: (date: string) => `Pakviesta: <time>${date}</time>`,
  showMore: "Rodyti daugiau kvietimų",
  firstPage: "Grįžti į pirmą puslapį",
  metaTitle: "Kvietimas",
  invitedYourCompany: (employer: string, date: string) => `Darbdavys <employer>${employer}</employer> pakvietė jūsų įmonę <time>${date}</time>.`,
  status: "Būsena",
  answered: (date: string) => `Atsakyta: <time>${date}</time>`,
  nextSteps: {
    invited: "Perskaitykite poreikį, tada priimkite arba atmeskite kvietimą. Darbdavys mato jūsų atsakymą.",
    viewed: "Perskaitykite poreikį, tada priimkite arba atmeskite kvietimą. Darbdavys mato jūsų atsakymą.",
    accepted: "Priėmėte šį kvietimą, ir darbdavys tai mato. Pateikite savo atsakymą su pasiūlymu.",
    declined: "Atmetėte šį kvietimą. Darbdavys mato jūsų atsakymą ir priežastį.",
    responded: "Atsakėte į šį kvietimą. Atidarykite savo atsakymą, kad jį perskaitytumėte, pakeistumėte arba atsiimtumėte.",
    withdrawn: "Darbdavys atsiėmė šį kvietimą, todėl į jį nebegalima atsakyti.",
    expired: "Poreikis buvo uždarytas anksčiau, nei atsakyta į kvietimą, todėl kvietimas nebegalioja.",
  },
  yourReason: (reason: string) => `Jūsų priežastis: ${reason}`,
  requirementNotOpen: (status: string) => `Poreikio būsena šiuo metu: ${status}, todėl partneriai dabar negali į jį atsakyti.`,
  requirementStatusInSentence: requirementLabels("lt").status,
  changesTitle: "Pakeitimai nuo pakvietimo",
  changesIntro: "Darbdavio išsaugoti šio poreikio pakeitimai nuo tada, kai jūsų įmonė buvo pakviesta, su ankstesnėmis ir naujomis reikšmėmis.",
  changesEmpty: "Darbdavys nepakeitė poreikio nuo tada, kai jūsų įmonė buvo pakviesta.",
  theRequirement: "Poreikis",
  closedNotice: "Šis kvietimas uždarytas, todėl rodomas tik jo pavadinimas ir darbdavys.",
  backToInvitations: "Grįžti į kvietimus",
  respondMetaTitle: "Atsakyti į kvietimą",
  respondTitle: "Atsakyti į šį kvietimą",
  respondCrumb: "Atsakyti",
} satisfies Translation<typeof en>;

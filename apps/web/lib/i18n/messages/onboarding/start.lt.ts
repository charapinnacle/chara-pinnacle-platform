import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./start";

const B = BRAND_NAME;

export default {
  welcomeTitle: "Sveiki",
  company: {
    title: "Papasakokite apie savo įmonę",
    partnerDescription: "Prieš įtraukdama jūsų įmonę į sąrašą, mūsų komanda peržiūri šiuos duomenis. Daugumą jų vėliau galėsite redaguoti.",
    employerDescription: "Taip jus mato kandidatai. Daugumą duomenų vėliau galėsite redaguoti.",
  },
  worker: {
    title: "Sukurkite savo CHARA Passport",
    description: "Vienas profilis visoms paraiškoms. Darbdavys jį mato tik tada, kai teikiate paraišką į vieną iš jo darbo skelbimų.",
  },
  chooseKind: {
    title: "Pasirinkite paskyros tipą",
    description: `Nurodykite, kaip naudositės ${B}, ir sutikite su tam skirtais dokumentais, kad užbaigtumėte paskyros kūrimą.`,
  },
  setUp: {
    worker: "Nustatykite darbuotojo paskyrą",
    company: "Nustatykite darbdavio paskyrą",
    recruitment_company: "Nustatykite įdarbinimo agentūros paskyrą",
    staffing_company: "Nustatykite laikinojo įdarbinimo įmonės paskyrą",
  },
  documentChanged: "Dokumentas, su kuriuo sutikote registruodamiesi, pasikeitė arba nebuvo užregistruotas. Kad tęstumėte, sutikite su dabartine versija.",
  acceptAndContinue: "Sutikti ir tęsti",
  security: {
    title: "Apsaugokite savo paskyrą",
    description: `Kaip savininkas matote kandidatų dokumentus ir įmonės atsiskaitymus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
  },
  welcome: {
    title: (name: string) => `Sveiki atvykę į ${B}, ${name}`,
    companyDescription: "Jūsų įmonė nustatyta, o paskyra apsaugota. Pasirinkite, nuo ko pradėti.",
    workerDescription: "Jūsų CHARA Passport paruoštas. Pasirinkite, nuo ko pradėti.",
    companyTiles: {
      postJob: { title: "Paskelbkite pirmąjį darbo skelbimą", text: "Aprašykite pareigas ir paskelbkite skelbimą." },
      invite: { title: "Pakvieskite savo komandą", text: "Samdykite kartu su kolegomis." },
      plan: { title: "Peržiūrėkite savo planą", text: "Palyginkite planus ir pasirinkite savąjį." },
    },
    workerTiles: {
      search: { title: "Ieškoti darbo", text: "Raskite darbo skelbimus, atitinkančius jūsų įgūdžius." },
      passport: { title: "Užpildykite savo CHARA Passport", text: "Pridėkite profesiją, įgūdžius ir kalbas." },
      availability: { title: "Nurodykite, kada galite dirbti", text: "Praneškite darbdaviams, kada galite pradėti." },
    },
  },
} satisfies Translation<typeof en>;

import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-profile";

export default {
  title: "Darbuotojo profilis",
  refusals: {
    plan: "Pilni darbuotojų profiliai įtraukti į mokamus planus, kuriuose yra darbuotojų paieška.",
    rate_limited: "Per trumpą laiką atidaryta per daug profilių. Palaukite minutę ir bandykite dar kartą.",
    direct_hiring_blocked: "Tiesiogiai įdarbinti iš šio darbuotojo šalies į jūsų šalį neleidžiama, todėl visas profilis nerodomas.",
    direct_hiring_partner_required:
      "Norint įdarbinti iš šio darbuotojo šalies į jūsų šalį, reikia licencijuoto įdarbinimo partnerio, todėl visas profilis nerodomas.",
  },
  cannotOpen: "Šio profilio atidaryti negalima.",
  seePlans: "Peržiūrėti planus",
  availableNow: "Gali pradėti iš karto",
  availableFrom: (date: string) => `Gali pradėti nuo ${date}`,
  notAvailable: "Negali pradėti",
  notice:
    "Šis darbuotojas pasirinko rodyti įmonėms visą profilį. Jūsų peržiūra ir kiekvienas atsisiuntimas matomi darbuotojo prieigos žurnale. Šiuos duomenis naudokite tik įdarbinimui.",
  overview: "Apžvalga",
  employmentHistory: "Darbo istorija",
  education: "Išsilavinimas",
  training: "Mokymai ir kvalifikacijos",
  workAuthorisation: "Teisė dirbti",
  documents: "Dokumentai",
  occupation: "Profesija",
  experience: "Patirtis",
  availability: "Galimybė pradėti darbą",
  wantsToWorkIn: "Nori dirbti šalyse",
  skills: "Įgūdžiai",
  languages: "Kalbos",
  years: (years: number) => plural("lt", years, { one: `${years} metai`, few: `${years} metai`, many: `${years} metų`, other: `${years} metų` }),
  until: (date: string) => `iki ${date}`,
  noDocuments: "Šis darbuotojas dar neįkėlė CV ar sertifikato.",
  cv: "CV",
  certificate: "Sertifikatas",
  document: {
    unavailable: "Šis dokumentas nebeprieinamas.",
    notScanned: "Šis failas dar tikrinamas, todėl jo kol kas atidaryti negalima.",
  },
} satisfies Translation<typeof en>;

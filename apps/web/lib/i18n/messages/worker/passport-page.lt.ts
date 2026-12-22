import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-page";

export default {
  title: "CHARA Passport",
  description: "Jūsų profilis taip, kaip jį mato darbdaviai, kai juo pasidalijate. Kiekviena dalis išsaugoma atskirai.",
  yourName: "Jūsų vardas",
  addHeadline: "Žemiau pridėkite antraštę ir šalį.",
  profileSections: "Profilio skiltys",
  groups: {
    aboutYou: "Apie jus",
    experience: "Patirtis",
    lookingFor: "Ko ieškote",
    visibility: "Matomumas ir dokumentai",
  },
  links: {
    basics: "Jūsų duomenys",
    occupation: "Profesija",
    skills: "Įgūdžiai",
    languages: "Kalbos",
    experience: "Patirtis ir galimybė pradėti darbą",
    education: "Išsilavinimas",
    training: "Mokymai",
    employmentHistory: "Darbo istorija",
    countries: "Šalys",
    industries: "Sektoriai",
    employmentTypes: "Užimtumo rūšys",
    authorizations: "Leidimas dirbti",
    findWorkers: "Darbuotojų paieška",
    documents: "Dokumentai",
    accessLog: "Prieigos žurnalas",
  },
  sections: {
    completeness: "Užpildymas",
    preferredCountries: "Pageidaujamos šalys",
    preferredIndustries: "Pageidaujami sektoriai",
    preferredEmploymentTypes: "Pageidaujamos užimtumo rūšys",
    documents: "Dokumentų tvarkymas",
  },
  descriptions: {
    education: "Mokyklos, kolegijos ir universitetai.",
    training: "Jūsų baigti kursai ir įgytos kvalifikacijos.",
    employmentHistory: "Jūsų ankstesni darbai pagal mėnesius.",
    authorizations: "Šalys, kuriose galite dirbti. Nurodykite tik šalį ir, jei yra, galiojimo pabaigos datą.",
    findWorkers:
      "Darbdaviai ir įdarbinimo agentūros naudojasi darbuotojų paieška. Jie mato jūsų kortelę tik tada, kai ją įjungiate, ir niekada nemato jūsų vardo.",
    documents: "Savo dokumentus matote tik jūs: jie saugomi privačiai, o čia galite juos atsisiųsti, pervadinti ar ištrinti.",
    accessLog:
      "Kiekvieną kartą, kai organizacija atidaro vieną iš jūsų dokumentų, tai užfiksuojama čia su data ir laiku. Jei įrašo neatpažįstate, praneškite apie jį.",
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-details";

export default {
  view: {
    numberOfWorkers: "Darbuotojų skaičius",
    location: "Vieta",
    furtherDestinations: "Papildomos paskirties šalys",
    industry: "Sektorius",
    startDate: "Pradžios data",
    projectDuration: "Projekto trukmė",
    permanent: "Nuolatinis arba neterminuotas",
    employmentType: "Įdarbinimo tipas",
    experience: "Patirtis",
    notStated: "Nenurodyta",
    salary: "Atlyginimas arba biudžetas",
    accommodation: "Apgyvendinimas",
    workPermit: "Pagalba gaunant leidimą dirbti",
    visa: "Pagalba gaunant vizą",
    recruitment: "Įdarbinimas",
    partners: "Darbo jėgos partneriai",
    whoCanSeeIt: "Kas gali matyti",
    marketplaceWithName: "Darbo užsakymų birža, su jūsų įmonės pavadinimu",
    marketplaceWithoutName: "Darbo užsakymų birža, be jūsų įmonės pavadinimo",
    publishedOn: "Paskelbta",
    occupations: "Profesijos",
    skills: "Įgūdžiai",
    yes: "Taip",
    no: "Ne",
  },
  history: {
    loadFailed: "Pakeitimų įkelti nepavyko. Įkelkite puslapį iš naujo ir bandykite dar kartą.",
    changedOn: (date: string) => `Pakeista <time>${date}</time>`,
    changedOnBy: (date: string, who: string) => `Pakeista <time>${date}</time> · ${who}`,
    before: "Prieš: ",
    after: "Po: ",
    none: "Nėra",
    formerMember: "Buvęs narys",
    companyMember: "Jūsų įmonės narys",
  },
  notice: {
    closesOn: (date: string) => `Uždaromas <time>${date}</time>`,
    extendHint: "Pratęskite jį, jei vis dar reikia darbuotojų; partneriai gali atsakyti iki tol.",
    pausedNote:
      "Jūsų pristabdytas poreikis taip pat bus uždarytas tą dieną, nebent jį pratęsite. Poreikis, pristabdytas pasibaigus jūsų prenumeratai, lieka pristabdytas, kol jį vėl atidarysite.",
  },
  partners: {
    heading: "Partneriai šiam poreikiui",
    draft: (countries: string) =>
      `Peržiūrėkite sąraše esančius partnerius, aptarnaujančius šias profesijas. Paskirties šalys: ${countries}. Paskelbkite poreikį, kad galėtumėte su jais dirbti.`,
    published: (countries: string) =>
      `Peržiūrėkite sąraše esančius partnerius, aptarnaujančius šias profesijas, ir kodėl kiekvienas iš jų pasiūlytas. Paskirties šalys: ${countries}.`,
    button: "Rasti partnerių šiam poreikiui",
  },
  workers: {
    heading: "Darbuotojai šiam poreikiui",
    body: "Ieškokite darbuotojų, kurie pasirinko būti randami, pradėdami nuo šio poreikio profesijos ir paskirties vietos, ir išsaugokite tinkamas korteles.",
    button: "Rasti darbuotojų šiam poreikiui",
  },
  match: {
    body: "Peržiūrėkite darbuotojus, įdarbinimo ir laikinojo įdarbinimo partnerius, kurių profiliai tinka šiam poreikiui, ir kodėl kiekvienas jų tinka.",
    button: "Rasti atitikmenų",
  },
  vacancies: {
    heading: "Darbo skelbimai tiesioginėms paraiškoms",
    loadFailed: "Susietų darbo skelbimų įkelti nepavyko. Įkelkite puslapį iš naujo ir bandykite dar kartą.",
    introCreate:
      "Kandidatai neteikia paraiškų darbo jėgos poreikiui. Sukurkite po vieną darbo skelbimo juodraštį kiekvienai profesijai, patikrinkite jį ir paskelbkite, kad gautumėte paraiškų.",
    introCreated: "Kandidatai neteikia paraiškų darbo jėgos poreikiui. Šie darbo skelbimai sukurti iš jo.",
    anonymous:
      "Partneriai mato šį poreikį kaip darbo užsakymą be jūsų įmonės pavadinimo. Paskelbtame darbo skelbime rodomas jūsų įmonės pavadinimas, todėl prieš skelbdami kiekvieną darbo skelbimą jį redaguokite ir pašalinkite viską, pagal ką partneriai galėtų jį susieti su darbo užsakymu. Darbo skelbimai sukuriami be miesto ir atlyginimo: įvedus tą patį miestą ir atlyginimą kaip darbo užsakyme, partneriai gali susieti darbo skelbimą su juo.",
    list: "Susieti darbo skelbimai",
    created: (date: string) => `Sukurta ${date}`,
    none: "Iš šio poreikio dar nesukurta jokių darbo skelbimų.",
  },
} satisfies Translation<typeof en>;

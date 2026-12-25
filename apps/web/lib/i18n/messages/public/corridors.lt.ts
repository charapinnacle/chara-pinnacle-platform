import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./corridors";

export default {
  workersAvailable: "Galimi darbuotojai",
  recruitmentPartners: "Įdarbinimo partneriai",
  staffingPartners: "Laikinojo įdarbinimo partneriai",
  signInToSee: "Prisijunkite, kad matytumėte galimus darbuotojus",
  fewerThan: (min: number) => `Mažiau nei ${min}`,
  notShownYet: "Dar nerodoma",
  figuresAsOf: (date: string) => `Duomenų data: ${date}.`,
  seeNetwork: (country: string) => `Peržiūrėti darbo jėgos tinklą: ${country}`,
  to: "–",
  pair: (source: string, destination: string) => `${source} – ${destination}`,
  index: {
    title: "Darbo jėgos koridoriai",
    lead: "Iš kurių šalių į katalogus įtraukti įdarbinimo ir laikinojo įdarbinimo partneriai pritraukia darbuotojų ir kurioms šalims jie įdarbina. Visi skaičiai paimti iš pačių partnerių profilių ir skelbimų.",
    threshold: (min: number) =>
      `Koridorius įtraukiamas, kai jame dirbančių partnerių skaičius pasiekia ${min}. Mažesni nei ${min} skaičiai rodomi kaip „Mažiau nei ${min}“, o galimi darbuotojai yra intervalas, rodomas prisijungusiems naudotojams, kai darbuotojus šiame koridoriuje skelbiančių partnerių skaičius pasiekia ${min}.`,
    filter: "Filtruoti koridorius",
    destinationCountry: "Paskirties šalis",
    allDestinations: "Visos paskirties šalys",
    sourceCountry: "Kilmės šalis",
    allSources: "Visos kilmės šalys",
    applyFilters: "Taikyti filtrus",
    noMatchTitle: "Šias šalis atitinkančių koridorių nėra",
    noneTitle: "Kol kas nėra rodomų koridorių",
    noMatchText: "Pasirinkite kitą šalį arba parodykite visus koridorius.",
    noneText: (min: number) => `Koridorius rodomas, kai jame dirbančių įtrauktų partnerių skaičius pasiekia ${min}.`,
    showEvery: "Rodyti visus koridorius",
    corridors: "Koridoriai",
  },
  corridor: {
    description: (source: string, destination: string) =>
      `Įdarbinimo ir laikinojo įdarbinimo partneriai, pritraukiantys darbuotojų iš kilmės šalies darbdaviams paskirties šalyje. Kilmės šalis: ${source}. Paskirties šalis: ${destination}.`,
    figures: "Koridoriaus duomenys",
    industries: "Sektoriai",
    suppressed: (min: number) => `Šiame koridoriuje dirbančių įtrauktų partnerių yra mažiau nei ${min}, todėl jo duomenys dar nerodomi.`,
    seeRecruitment: "Peržiūrėti įdarbinimo partnerius",
    seeStaffing: "Peržiūrėti laikinojo įdarbinimo partnerius",
    footnote: (min: number) =>
      `Mažesni nei ${min} skaičiai rodomi kaip „Mažiau nei ${min}“. Galimi darbuotojai yra intervalas pagal skelbimus, kuriuos partneriai neseniai patvirtino; jis rodomas prisijungusiems naudotojams, kai darbuotojus čia skelbiančių partnerių skaičius pasiekia ${min}.`,
  },
  network: {
    breadcrumb: (country: string) => `Tinklas: ${country}`,
    title: (country: string) => `Darbo jėgos tinklas: ${country}`,
    description: (country: string) =>
      `Įdarbinimo ir laikinojo įdarbinimo partneriai, aptarnaujantys šios šalies darbdavius, pagal sektorių ir profesiją. Šalis: ${country}.`,
    emptyTitle: (country: string) => `Tinklo dar nėra: ${country}`,
    emptyText: (min: number) => `Sektorius rodomas, kai jį čia aptarnaujančių įtrauktų partnerių skaičius pasiekia ${min}.`,
    seeAll: "Peržiūrėti visus koridorius",
    occupationsIn: (industry: string) => `Profesijos sektoriuje: ${industry}`,
    recruitmentBySource: "Įdarbinimo agentūros pagal šalį, iš kurios jos pritraukia darbuotojų",
    staffingByBase: "Laikinojo įdarbinimo įmonės pagal šalį, kurioje jos įsikūrusios",
    countryCompanies: (country: string, count: number) =>
      `${country}: ${formatCount(count, "lt")} ${plural("lt", count, { one: "įmonė", few: "įmonės", many: "įmonės", other: "įmonių" })}`,
    noCountry: (min: number) => `Kol kas nėra šalies, kurioje įmonių skaičius pasiektų ${min}`,
    footnote: (min: number) =>
      `Mažesni nei ${min} skaičiai rodomi kaip „Mažiau nei ${min}“, o sektoriai, profesijos ir šalys, kuriose partnerių mažiau nei ${min}, nerodomi. Galimi darbuotojai rodomi prisijungusiems naudotojams. Interaktyvus tinklo žemėlapis bus vėliau.`,
  },
} satisfies Translation<typeof en>;

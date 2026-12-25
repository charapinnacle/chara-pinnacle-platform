import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./seo";

const B = BRAND_NAME;

export default {
  legalIndexDescription: `Dabartinė kiekvieno ${B} teisinio dokumento versija – sąlygos, privatumo politika ir taisyklės – su paskelbimo data. Tik anglų kalba.`,
  legalPageDescription: (title: string, version: number, date: string) =>
    `${title} (${B}): versija ${version}, paskelbta ${date}. Dokumentas pateikiamas tik anglų kalba.`,
  recruitmentDirectory: {
    title: "Rasti įdarbinimo partnerių",
    description: `Ieškokite įdarbinimo agentūrų ${B} pagal paskirties šalį, profesiją, kilmės šalį, sektorių, kalbą ir įdarbinimo tipą.`,
  },
  staffingDirectory: {
    title: "Rasti laikinojo įdarbinimo partnerių",
    description: `Ieškokite laikinojo įdarbinimo įmonių ${B} pagal aptarnaujamą rinką, profesiją, veiklos šalį, sektorių, įdarbinimo tipą ir darbo jėgos dydį.`,
  },
  forPartners: {
    title: "Įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms",
    description: `Kaip įdarbinimo agentūros ir laikinojo įdarbinimo įmonės įtraukiamos į ${B} katalogus, kuriuose darbdaviai ieško partnerių.`,
  },
  jobOrdersDescription: `Kaip darbdaviai ${B} skelbia darbo jėgos poreikius kaip darbo užsakymus įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms ir kas juos mato.`,
  findCompaniesDescription: `Kaip ${B} įdarbinimo agentūros ir laikinojo įdarbinimo įmonės randa darbdavius su viešu įmonės puslapiu ir atvirais darbo užsakymais.`,
  findWorkersDescription: `Kaip ${B} darbdaviai, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės randa darbuotojus, kurie sutiko būti randami, be vardų ir kontaktų.`,
  requestWorkersDescription: `Kaip ${B} darbdaviai prašo laikinojo įdarbinimo partnerių darbuotojų: profesija, skaičius, vieta ir pradžia vienoje užklausoje.`,
  rankingDescription: `Parametrai, lemiantys įdarbinimo ir laikinojo įdarbinimo partnerių eiliškumą ${B} paieškose, ir tai, kas jo niekada nelemia.`,
  corridorsDescription: `Iš kur ${B} įdarbinimo ir laikinojo įdarbinimo partneriai atrenka darbuotojus ir kurioms šalims jie dirba, su laisvų darbuotojų skaičiaus intervalais.`,
  corridor: {
    title: (source: string, destination: string) => `Darbo jėgos koridorius: ${source} – ${destination}`,
    description: (source: string, destination: string) =>
      `${B} įdarbinimo ir laikinojo įdarbinimo partneriai šiame koridoriuje. Kilmės šalis: ${source}. Paskirties šalis: ${destination}.`,
  },
  jobSearchDescription: (heading: string) => `${heading}: laisvos ${B} darbdavių darbo vietos, naujausios pirmiau, su darbdaviu, vieta ir atlyginimu.`,
  network: {
    title: (destination: string) => `Darbo jėgos tinklas: ${destination}`,
    description: (destination: string) =>
      `${B} įdarbinimo ir laikinojo įdarbinimo partneriai pagal sektorių, profesiją ir šalį. Paskirties šalis: ${destination}.`,
  },
  listSeparator: ", ",
  partner: {
    kinds: {
      recruitment_company: "įdarbinimo agentūra",
      staffing_company: "laikinojo įdarbinimo įmonė",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Būstinė: ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
      `${name} – ${kind}. Būstinė: ${basedIn}. Darbuotojų kilmės šalys: ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Būstinė: ${basedIn}. Paskirties šalys: ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name} – ${kind}. Būstinė: ${basedIn}. Darbuotojų kilmės šalys: ${sources}. Paskirties šalys: ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - įmonė, ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
    description: (name: string, country: string) => `Laisvos darbo vietos: ${name}. Šalis: ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `Laisvos darbo vietos: ${name}. Sektorius: ${industry}. Šalis: ${country}.`,
  },
} satisfies Translation<typeof en>;

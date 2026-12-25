import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./statistics";

export default {
  title: "Statistika",
  intro: "Paraiškos pagal etapą, tik skaičiai. Dienos nurodytos UTC laiku, abi imtinai, ne daugiau kaip 366.",
  introWithPartners: "Paraiškos pagal etapą, partnerių paieškos ir partnerių tinklas, tik skaičiai. Dienos nurodytos UTC laiku, abi imtinai, ne daugiau kaip 366.",
  from: "Nuo",
  to: "Iki",
  show: "Rodyti",
  partnerSearches: "Partnerių paieškos",
  partnerNetwork: "Partnerių tinklas",
  partnerNetworkIntro:
    "Partnerių organizacijos, jų patikra ir moderavimas, paieškos, išsaugojimai ir sekimai pagal laikotarpį, su atskiru intervalu ir laikotarpiu. Mažesnė už privatumo slenkstį reikšmė nerodoma.",
  stages: {
    caption: (from: string, to: string) => `Paraiškos, pateiktos nuo ${from} iki ${to}`,
    stage: "Etapas",
    applications: "Paraiškos",
    allStages: "Visi etapai",
  },
  searches: {
    kinds: {
      recruitment: "Įdarbinimo partnerių paieškos",
      staffing: "Laikinojo įdarbinimo partnerių paieškos",
      available_workforce: "Laisvos darbo jėgos paieškos",
      employers: "Darbdavių paieškos",
    },
    caption: (label: string, from: string, to: string) => `${label}: nuo ${from} iki ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} be rezultatų pagal paskirties šalį: nuo ${from} iki ${to}`,
    searches: "Paieškos",
    count: "Skaičius",
    share: "Dalis",
    withResults: "Su bent vienu rezultatu",
    withoutResults: "Be rezultatų",
    all: "Visos paieškos",
    destination: "Paskirties šalis",
    searchesWithoutResults: "Paieškos be rezultatų",
    noDestination: (min: number) => `Nė viena paskirties šalis neturi ${min} ar daugiau paieškų be rezultatų.`,
  },
} satisfies Translation<typeof en>;

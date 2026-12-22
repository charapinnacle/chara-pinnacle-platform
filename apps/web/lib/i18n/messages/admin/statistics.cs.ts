import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./statistics";

export default {
  title: "Statistiky",
  intro: "Žádosti podle fáze, pouze počty. Dny jsou v UTC, oba včetně, nejvýše 366.",
  introWithPartners: "Žádosti podle fáze, vyhledávání partnerů a síť partnerů, pouze počty. Dny jsou v UTC, oba včetně, nejvýše 366.",
  from: "Od",
  to: "Do",
  show: "Zobrazit",
  partnerSearches: "Vyhledávání partnerů",
  partnerNetwork: "Síť partnerů",
  partnerNetworkIntro:
    "Partnerské organizace, jejich kontrola a moderování, vyhledávání, uložení a sledování za období, s vlastním rozsahem a obdobím. Hodnota pod hranicí ochrany soukromí se nezobrazuje.",
  stages: {
    caption: (from: string, to: string) => `Žádosti vytvořené od ${from} do ${to}`,
    stage: "Fáze",
    applications: "Žádosti",
    allStages: "Všechny fáze",
  },
  searches: {
    kinds: {
      recruitment: "Vyhledávání náborových partnerů",
      staffing: "Vyhledávání partnerů – agentur práce",
      available_workforce: "Vyhledávání dostupné pracovní síly",
      employers: "Vyhledávání zaměstnavatelů",
    },
    caption: (label: string, from: string, to: string) => `${label}: od ${from} do ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} bez výsledků podle cílové země: od ${from} do ${to}`,
    searches: "Vyhledávání",
    count: "Počet",
    share: "Podíl",
    withResults: "S alespoň jedním výsledkem",
    withoutResults: "Bez výsledků",
    all: "Všechna vyhledávání",
    destination: "Cílová země",
    searchesWithoutResults: "Vyhledávání bez výsledků",
    noDestination: (min: number) => `Žádná cílová země nemá ${min} nebo více vyhledávání bez výsledků.`,
  },
} satisfies Translation<typeof en>;

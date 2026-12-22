import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-workforce";

export default {
  failureTitle: "Dostupnou pracovní sílu se nepodařilo vyhledat",
  heading: "Dostupná pracovní síla",
  intro:
    "Kdo vám může včas dodat pracovníky. Počítají se jen nedávno potvrzené nabídky; měsíční kapacita se počítá poměrně. Nejdříve se zobrazují partneři, kteří mají všechny pracovníky k dispozici hned, pak ti s nejnovějším potvrzením.",
  formLabel: "Hledat dostupnou pracovní sílu",
  occupation: "Profese",
  chooseOccupation: "Vyberte profesi",
  noMatchingOccupation: "Žádná odpovídající profese",
  destination: "Cílová země",
  chooseCountry: "Vyberte zemi",
  noMatchingCountry: "Žádná odpovídající země",
  workersNeeded: "Potřebný počet pracovníků",
  withinDays: "Do (dní)",
  searching: "Hledání...",
  search: "Hledat dostupnou pracovní sílu",
  notInPlan: "Vyhledávání dostupné pracovní síly vyžaduje placený tarif pro zaměstnavatele.",
  rateLimited: "Příliš mnoho hledání. Počkejte minutu a zkuste to znovu.",
  noPartner: (days: number) =>
    `Žádný partner to nedokáže zajistit do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}`,
  tryLonger: "Zkuste delší časový rámec nebo méně pracovníků.",
  canSupply: (count: number) => `Partneři, kteří to mohou zajistit: ${count}`,
  canSupplyMore: (count: number) => `Partneři, kteří to mohou zajistit: ${count}, další na vyžádání`,
  listLabel: "Partneři s dostupnou pracovní silou",
  showMore: "Zobrazit další partnery",
  supplierLine: (now: string, supply: string) => `Dostupných nyní: ${now}, v časovém rámci: ${supply}`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: dostupných ${available}, měsíčně ${monthly}, od ${date}.`,
  listingNow: (country: string, available: string, monthly: string) => `${country}: dostupných ${available}, měsíčně ${monthly}, k dispozici hned.`,
  errors: {
    occupation: "Vyberte profesi ze seznamu.",
    destination: "Vyberte cílovou zemi ze seznamu.",
    workers: "Zadejte počet pracovníků od 1 do 100 000.",
    withinDays: "Zadejte počet dní od 1 do 365.",
  },
} satisfies Translation<typeof en>;

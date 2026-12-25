import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-workforce";

export default {
  failureTitle: "Nepavyko ieškoti turimos darbo jėgos",
  heading: "Turima darbo jėga",
  intro:
    "Kas gali laiku pateikti jums reikalingus darbuotojus. Skaičiuojami tik neseniai patvirtinti įrašai; mėnesio pajėgumai skaičiuojami proporcingai. Pirmiausia rodomi partneriai, kurie visus darbuotojus turi jau dabar, tada neseniausiai patvirtinę.",
  formLabel: "Ieškoti turimos darbo jėgos",
  occupation: "Profesija",
  chooseOccupation: "Pasirinkite profesiją",
  noMatchingOccupation: "Atitinkančių profesijų nėra",
  destination: "Paskirties šalis",
  chooseCountry: "Pasirinkite šalį",
  noMatchingCountry: "Atitinkančių šalių nėra",
  workersNeeded: "Reikia darbuotojų",
  withinDays: "Per (dienų)",
  searching: "Ieškoma...",
  search: "Ieškoti turimos darbo jėgos",
  notInPlan: "Turimos darbo jėgos paieškai reikia mokamo darbdavio plano.",
  rateLimited: "Per daug paieškų. Palaukite minutę ir bandykite dar kartą.",
  noPartner: (days: number) =>
    `Nė vienas partneris negali to pateikti per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
  tryLonger: "Pabandykite ilgesnį laikotarpį arba mažiau darbuotojų.",
  canSupply: (count: number) => `Partnerių, galinčių tai pateikti: ${count}`,
  canSupplyMore: (count: number) => `Partnerių, galinčių tai pateikti: ${count}, daugiau – paprašius`,
  listLabel: "Partneriai, turintys darbo jėgos",
  showMore: "Rodyti daugiau partnerių",
  supplierLine: (now: string, supply: string) => `Turima dabar: ${now}, per laikotarpį: ${supply}`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: turima ${available}, per mėnesį ${monthly}, nuo ${date}.`,
  listingNow: (country: string, available: string, monthly: string) => `${country}: turima ${available}, per mėnesį ${monthly}, prieinami dabar.`,
  errors: {
    occupation: "Pasirinkite profesiją iš sąrašo.",
    destination: "Pasirinkite paskirties šalį iš sąrašo.",
    workers: "Įveskite darbuotojų skaičių nuo 1 iki 100 000.",
    withinDays: "Įveskite dienų skaičių nuo 1 iki 365.",
  },
} satisfies Translation<typeof en>;

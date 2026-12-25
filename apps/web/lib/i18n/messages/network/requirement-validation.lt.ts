import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-validation";

export default {
  wholeNumber: (min: number, max: number) => `Įveskite sveikąjį skaičių nuo ${formatCount(min, "lt")} iki ${formatCount(max, "lt")}.`,
  titleTooLong: (max: number) => `Pavadinime gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  cityTooLong: (max: number) => `Miesto ar regiono pavadinime gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  skillsTooLong: (max: number) => `Įgūdžių aprašyme gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  selectOccupation: "Pasirinkite profesiją iš sąrašo.",
  enterQuantity: "Įveskite, kiek šios profesijos darbuotojų jums reikia.",
  selectCountry: "Pasirinkite šalį iš sąrašo.",
  enterWorkers: "Įveskite darbuotojų skaičių.",
  enterCity: "Įveskite miestą arba regioną.",
  selectIndustry: "Pasirinkite sektorių iš sąrašo.",
  destinationsMax: (max: number) =>
    `Pridėkite ne daugiau kaip ${max} ${plural("lt", max, { one: "papildomą paskirties šalį", few: "papildomas paskirties šalis", other: "papildomų paskirties šalių" })}.`,
  occupationsMin: "Pridėkite bent vieną profesiją.",
  occupationsMax: (max: number) => `Pridėkite ne daugiau kaip ${max} ${plural("lt", max, { one: "profesiją", few: "profesijas", other: "profesijų" })}.`,
  enterStartDate: "Įveskite pradžios datą.",
  validDate: "Pasirinkite tinkamą datą.",
  startInPast: "Pradžios data negali būti praeityje.",
  startTooLate: "Pasirinkite pradžios datą per artimiausius 3 metus.",
  selectEmploymentType: "Pasirinkite įdarbinimo tipą.",
  selectCurrency: "Pasirinkite valiutą iš sąrašo.",
  selectPayPeriod: "Pasirinkite mokėjimo laikotarpį.",
  selectRecruitmentPreference: "Pasirinkite, kokių kandidatų ieškote.",
  choosePartnerNeed: "Pasirinkite, ar jums reikia darbo jėgos partnerių.",
  duplicateDestination: "Ši šalis jau yra tarp paskirties šalių.",
  duplicateOccupation: "Ši profesija jau nurodyta.",
  quantitiesSum: (total: number) => `Kiekių suma turi būti ${formatCount(total, "lt")}.`,
  prohibitedCriterion: "Poreikiuose negalima reikalauti nurodyti lyties, amžiaus, pilietybės ar kitų asmeninių savybių.",
} satisfies Translation<typeof en>;

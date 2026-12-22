import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match-form";

export default {
  ariaLabel: "Ko jums reikia",
  failureTitle: "Nepavyko rasti atitikmenų",
  destination: "Paskirties šalis",
  chooseCountry: "Pasirinkite šalį",
  industry: "Sektorius",
  chooseIndustry: "Pasirinkite sektorių",
  occupation: "Profesija",
  searchOccupation: "Ieškokite profesijos",
  noOccupation: "Tinkamos profesijos nėra",
  workers: "Darbuotojų skaičius",
  start: "Pradžios data",
  recruitment: "Įdarbinimo tipas",
  chooseRecruitment: "Pasirinkite įdarbinimo tipą",
  submit: "Rasti atitikmenis",
  submitting: "Ieškoma atitikmenų...",
  notInPlan: "CHARA Match įtrauktas į kiekvieną mokamą darbdavio planą.",
  upgrade: "Pasirinkti aukštesnį planą",
  askOwner: "Paprašykite savo organizacijos savininko arba administratoriaus pasirinkti planą.",
  tooManySearches: "Per daug paieškų. Palaukite minutę ir bandykite dar kartą.",
  errors: {
    selectCountry: "Pasirinkite šalį iš sąrašo.",
    selectIndustry: "Pasirinkite sektorių iš sąrašo.",
    selectOccupation: "Pasirinkite profesiją iš sąrašo.",
    enterWorkers: "Įveskite darbuotojų skaičių.",
    workersRange: (max: number) => `Įveskite sveikąjį skaičių nuo 1 iki ${formatCount(max, "lt")}.`,
    enterStart: "Įveskite pradžios datą.",
    validDate: "Pasirinkite tinkamą datą.",
    startInPast: "Pradžios data negali būti praeityje.",
    startTooLate: "Pasirinkite pradžios datą per artimiausius 3 metus.",
    selectRecruitment: "Pasirinkite įdarbinimo tipą.",
    checkValue: "Patikrinkite šią reikšmę ir bandykite dar kartą.",
  },
} satisfies Translation<typeof en>;

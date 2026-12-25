import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search-errors";

export default {
  keywordTooLong: "Raktažodis turi būti ne ilgesnis nei 100 simbolių.",
  selectCountry: "Pasirinkite šalį iš sąrašo.",
  cityTooLong: "Miesto pavadinimas turi būti ne ilgesnis nei 100 simbolių.",
  employerLength: "Darbdavio pavadinimas turi būti nuo 2 iki 100 simbolių.",
  experienceFormat: (max: number) => `Įveskite patirtį sveikuoju metų skaičiumi nuo 0 iki ${max}.`,
  selectOccupation: "Pasirinkite profesiją iš sąrašo.",
  selectIndustry: "Pasirinkite sektorių iš sąrašo.",
  selectEmploymentType: "Pasirinkite užimtumo tipą iš sąrašo.",
  salaryFormat: "Įveskite sumą, didesnę nei 0 ir ne didesnę nei 9999999.99, pavyzdžiui, 2800 arba 2800.50.",
  selectCurrency: "Pasirinkite valiutą iš sąrašo.",
  selectPayPeriod: "Pasirinkite mokėjimo laikotarpį iš sąrašo.",
  selectRecruitment: "Pasirinkite vietinį arba tarptautinį įdarbinimą.",
  currencyForSalary: "Pasirinkite minimalaus atlyginimo valiutą.",
  periodForSalary: "Pasirinkite minimalaus atlyginimo mokėjimo laikotarpį.",
  invalidCursor: "Puslapio nuoroda neteisinga, todėl rodomas pirmasis puslapis.",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search-errors";

export default {
  keywordTooLong: "Słowo kluczowe może mieć najwyżej 100 znaków.",
  selectCountry: "Wybierz kraj z listy.",
  cityTooLong: "Nazwa miasta może mieć najwyżej 100 znaków.",
  employerLength: "Nazwa pracodawcy musi mieć od 2 do 100 znaków.",
  experienceFormat: (max: number) => `Wpisz doświadczenie jako całkowitą liczbę lat od 0 do ${max}.`,
  selectOccupation: "Wybierz zawód z listy.",
  selectIndustry: "Wybierz branżę z listy.",
  selectEmploymentType: "Wybierz rodzaj zatrudnienia z listy.",
  salaryFormat: "Wpisz kwotę większą od 0 i nie większą niż 9999999.99, na przykład 2800 lub 2800.50.",
  selectCurrency: "Wybierz walutę z listy.",
  selectPayPeriod: "Wybierz okres wynagrodzenia z listy.",
  selectRecruitment: "Wybierz rekrutację lokalną lub zagraniczną.",
  currencyForSalary: "Wybierz walutę minimalnego wynagrodzenia.",
  periodForSalary: "Wybierz okres minimalnego wynagrodzenia.",
  invalidCursor: "Link do strony jest nieprawidłowy, dlatego wyświetlana jest pierwsza strona.",
} satisfies Translation<typeof en>;

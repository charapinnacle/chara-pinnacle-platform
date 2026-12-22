import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-validation";

export default {
  inquiryTooShort: (min: number) => `Parašykite bent ${formatCount(min, "lt")} simb., kad partneris suprastų, ko jums reikia.`,
  inquiryTooLong: (max: number) => `Užklausoje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  messageTooLong: (max: number) => `Žinutėje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  noControlCharacters: "Pašalinkite specialiuosius simbolius.",
  selectOccupation: "Pasirinkite profesiją iš sąrašo.",
  quantityRange: (max: number) => `Įveskite darbuotojų skaičių nuo 1 iki ${formatCount(max, "lt")}.`,
  selectCountry: "Pasirinkite šalį iš sąrašo.",
  enterCity: "Įveskite miestą arba regioną.",
  cityTooLong: (max: number) => `Miesto ar regiono pavadinime gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  enterStartDate: "Įveskite pradžios datą.",
  invalidDate: "Pasirinkite tinkamą datą.",
  startDateInPast: "Pradžios data negali būti praeityje.",
  selectVacancy: "Pasirinkite darbo skelbimą.",
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-validation";

export default {
  inquiryTooShort: (min: number) =>
    `Napisz co najmniej ${formatCount(min, "pl")} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}, aby partner wiedział, czego potrzebujesz.`,
  inquiryTooLong: (max: number) =>
    `Zapytanie może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  messageTooLong: (max: number) =>
    `Wiadomość może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  noControlCharacters: "Usuń znaki specjalne.",
  selectOccupation: "Wybierz zawód z listy.",
  quantityRange: (max: number) => `Podaj liczbę pracowników od 1 do ${formatCount(max, "pl")}.`,
  selectCountry: "Wybierz kraj z listy.",
  enterCity: "Podaj miasto lub region.",
  cityTooLong: (max: number) =>
    `Miasto lub region może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  enterStartDate: "Podaj datę rozpoczęcia.",
  invalidDate: "Wybierz prawidłową datę.",
  startDateInPast: "Data rozpoczęcia nie może być w przeszłości.",
  selectVacancy: "Wybierz ofertę pracy.",
} satisfies Translation<typeof en>;

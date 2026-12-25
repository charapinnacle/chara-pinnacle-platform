import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseRole: "Wybierz rolę.",
  searchTooShort: "Wpisz co najmniej 3 znaki.",
  atMost: (count: number) => `Użyj najwyżej ${count} znaków.`,
  atLeast: (count: number) => `Użyj co najmniej ${count} znaków.`,
  enterReason: "Podaj powód.",
  reasonTooShort: "Podaj powód o długości co najmniej 10 znaków.",
  reasonTooLong: (count: number) => `Powód może mieć najwyżej ${count} znaków.`,
  invalidUserId: "Podaj prawidłowy identyfikator użytkownika.",
  dateFormat: "Podaj datę w formacie rok-miesiąc-dzień.",
  startAfterEnd: "Data początkowa nie może być późniejsza niż data końcowa.",
  atMostDays: (days: number) => `Wybierz najwyżej ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dni" })}.`,
  choosePeriod: "Wybierz okres.",
  endAfterToday: "Data końcowa nie może być późniejsza niż dzisiaj.",
  slugFormat: "Użyj małych liter, cyfr i pojedynczych łączników.",
  titleLength: "Podaj tytuł o długości od 3 do 200 znaków.",
  enterBody: "Wpisz tekst dokumentu.",
  bodyTooLong: "Tekst może mieć najwyżej 200 000 znaków.",
  changeSummaryLength: "Opisz zmianę w 10 do 1000 znaków.",
  confirmIdentity: "Potwierdź, że tożsamość tej osoby została zweryfikowana.",
} satisfies Translation<typeof en>;

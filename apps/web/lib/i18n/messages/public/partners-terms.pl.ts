import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-terms";

export default {
  errors: {
    noteTooLong: (max: number) =>
      `Wpisz maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    noteCharacters: "Usuń podziały wierszy i znaki specjalne.",
    placements: (max: number) => `Podaj liczbę całkowitą od 0 do ${formatCount(max, "pl")}.`,
    countries: (max: number) =>
      `Wybierz maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "kraj", few: "kraje", many: "krajów", other: "kraju" })}.`,
  },
  lines: {
    noGuarantee: "Brak gwarancji zastępstwa",
    freeReplacement: (days: number) =>
      `Bezpłatne zastępstwo w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}`,
    shortestAssignment: (weeks: number) =>
      `Najkrótsze zlecenie: ${formatCount(weeks, "pl")} ${plural("pl", weeks, { one: "tydzień", few: "tygodnie", many: "tygodni", other: "tygodnia" })}`,
    placed: (count: number) => `Pracownicy zatrudnieni w ostatnich 12 miesiącach: ${formatCount(count, "pl")}`,
    placedIn: (countries: string) => `Kraje zatrudnienia: ${countries}`,
    listSeparator: ", ",
  },
} satisfies Translation<typeof en>;

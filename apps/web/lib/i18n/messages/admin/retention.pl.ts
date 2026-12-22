import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention";

export default {
  intro:
    "Dane starsze niż ich okres są usuwane przez codzienne czyszczenie. Zmiana obowiązuje od następnego uruchomienia i jest zapisywana ze starym i nowym okresem oraz podanym powodem.",
  empty: "Nie ustawiono okresów przechowywania",
  caption: "Okresy przechowywania",
  columns: { data: "Dane", days: "Dni", months: "Miesiące", actions: "Działania" },
  migrationOnly: "Zmieniane tylko migracją",
  lessThanMonth: "mniej niż 1 miesiąc",
  months: (count: number) =>
    `${formatCount(count, "pl")} ${plural("pl", count, { one: "miesiąc", few: "miesiące", many: "miesięcy", other: "miesiąca" })}`,
  period: (days: number, months: string) =>
    `${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} (${months})`,
  change: (label: string) => `Zmień<sr>: ${label}</sr>`,
  failure: "Okres przechowywania nie został zapisany",
  nothingChanged: "Nic nie zostało zmienione. Podaj nowy okres.",
  saved: (label: string) => `Zapisano: ${label}`,
  now: (period: string) => `Teraz: ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  shorterWarning: "Rekordy starsze niż nowy okres zostaną usunięte podczas następnego codziennego czyszczenia i nie będzie można ich przywrócić.",
  back: "Wstecz",
  save: "Zapisz okres",
  periodInDays: "Okres w dniach",
  daysHint: "Liczba całkowita od 1 do 3650 dni (10 lat).",
  reviewChange: "Sprawdź zmianę",
  errors: {
    reason: "Podaj powód o długości od 10 do 500 znaków.",
    days: "Podaj liczbę całkowitą dni od 1 do 3650.",
    notEditable: "Tego okresu nie można tu zmienić.",
  },
} satisfies Translation<typeof en>;

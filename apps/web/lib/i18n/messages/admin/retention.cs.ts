import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention";

export default {
  intro:
    "Data starší než jejich doba uchovávání maže každodenní úklid. Změna platí od příštího spuštění a zaznamená se se starou a novou dobou a vaším důvodem.",
  empty: "Nejsou nastaveny žádné doby uchovávání",
  caption: "Doby uchovávání",
  columns: { data: "Data", days: "Dny", months: "Měsíce", actions: "Akce" },
  migrationOnly: "Mění se pouze migrací",
  lessThanMonth: "méně než 1 měsíc",
  months: (count: number) =>
    `${formatCount(count, "cs")} ${plural("cs", count, { one: "měsíc", few: "měsíce", many: "měsíce", other: "měsíců" })}`,
  period: (days: number, months: string) =>
    `${formatCount(days, "cs")} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })} (${months})`,
  change: (label: string) => `Změnit<sr>: ${label}</sr>`,
  failure: "Doba uchovávání nebyla uložena",
  nothingChanged: "Nic se nezměnilo. Zadejte novou dobu.",
  saved: (label: string) => `Uloženo: ${label}`,
  now: (period: string) => `Nyní: ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  shorterWarning: "Záznamy starší než nová doba se smažou při příštím každodenním úklidu a nelze je obnovit.",
  back: "Zpět",
  save: "Uložit dobu",
  periodInDays: "Doba ve dnech",
  daysHint: "Celé číslo od 1 do 3 650 dní (10 let).",
  reviewChange: "Zkontrolovat změnu",
  errors: {
    reason: "Uveďte důvod o délce 10 až 500 znaků.",
    days: "Zadejte celý počet dní od 1 do 3 650.",
    notEditable: "Tuto dobu zde nelze změnit.",
  },
} satisfies Translation<typeof en>;

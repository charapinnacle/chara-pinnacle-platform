import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-freshness";

export default {
  confirmedToday: "Potwierdzono dzisiaj.",
  confirmedYesterday: (date: string) => `Potwierdzono wczoraj, ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `Potwierdzono ${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} temu, ${date}.`,
  hiddenFromSearch: "Ukryte w wyszukiwaniu",
  confirmToShowAgain: "Potwierdź, aby wpis znów był widoczny.",
  confirmWithin: (days: number) =>
    `Potwierdź w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}, aby wpis pozostał widoczny.`,
  availableNow: (available: string, monthly: string) => `Dostępni teraz: ${available}, miesięcznie: ${monthly}`,
  availableFrom: (available: string, date: string, monthly: string) => `Dostępni od ${date}: ${available}, miesięcznie: ${monthly}`,
  removalWarning: (names: string, total: number) => `Usuwasz: ${names}. Zostaną też usunięte wpisy o dostępności (${formatCount(total, "pl")}).`,
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-freshness";

export default {
  confirmedToday: "Potvrzeno dnes.",
  confirmedYesterday: (date: string) => `Potvrzeno včera, ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `Potvrzeno před ${formatCount(days, "cs")} ${plural("cs", days, { one: "dnem", few: "dny", many: "dne", other: "dny" })}, ${date}.`,
  hiddenFromSearch: "Skryto ve vyhledávání",
  confirmToShowAgain: "Potvrďte, aby se záznam znovu zobrazoval.",
  confirmWithin: (days: number) =>
    `Potvrďte do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}, aby záznam zůstal viditelný.`,
  availableNow: (available: string, monthly: string) => `K dispozici nyní: ${available}, měsíčně: ${monthly}`,
  availableFrom: (available: string, date: string, monthly: string) => `K dispozici od ${date}: ${available}, měsíčně: ${monthly}`,
  removalWarning: (names: string, total: number) => `Odebíráte: ${names}. Odstraní se tím i záznamy o dostupnosti (${formatCount(total, "cs")}).`,
} satisfies Translation<typeof en>;

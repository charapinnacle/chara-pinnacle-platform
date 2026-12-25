import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-freshness";

export default {
  confirmedToday: "Patvirtinta šiandien.",
  confirmedYesterday: (date: string) => `Patvirtinta vakar, ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `Patvirtinta prieš ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}, ${date}.`,
  hiddenFromSearch: "Paslėptas paieškoje",
  confirmToShowAgain: "Patvirtinkite, kad skelbimas vėl būtų rodomas.",
  confirmWithin: (days: number) =>
    `Patvirtinkite per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}, kad skelbimas liktų matomas.`,
  availableNow: (available: string, monthly: string) => `Prieinama dabar: ${available}, per mėnesį: ${monthly}`,
  availableFrom: (available: string, date: string, monthly: string) => `Prieinama nuo ${date}: ${available}, per mėnesį: ${monthly}`,
  removalWarning: (names: string, total: number) => `Šalinama: ${names}. Kartu bus ištrinti prieinamumo skelbimai (${formatCount(total, "lt")}).`,
} satisfies Translation<typeof en>;

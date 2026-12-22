import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-freshness";

export default {
  confirmedToday: "Heute bestätigt.",
  confirmedYesterday: (date: string) => `Gestern bestätigt, am ${date}.`,
  confirmedDaysAgo: (days: number, date: string) =>
    `Vor ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} bestätigt, am ${date}.`,
  hiddenFromSearch: "In der Suche ausgeblendet",
  confirmToShowAgain: "Bestätigen Sie den Eintrag, um ihn wieder anzuzeigen.",
  confirmWithin: (days: number) =>
    `Bestätigen Sie den Eintrag innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })}, damit er sichtbar bleibt.`,
  availableNow: (available: string, monthly: string) => `${available} sofort verfügbar, ${monthly} pro Monat`,
  availableFrom: (available: string, date: string, monthly: string) => `${available} verfügbar ab ${date}, ${monthly} pro Monat`,
  removalWarning: (names: string, total: number) =>
    `Entfernt werden: ${names}. Dabei werden auch ${formatCount(total, "de")} ${plural("de", total, { one: "Verfügbarkeitseintrag", other: "Verfügbarkeitseinträge" })} gelöscht.`,
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention";

export default {
  intro:
    "Daten, die älter als ihre Frist sind, löscht der tägliche Aufbewahrungslauf. Eine Änderung gilt ab dem nächsten Lauf und wird mit alter und neuer Frist und Ihrem Grund gespeichert.",
  empty: "Es sind keine Aufbewahrungsfristen festgelegt",
  caption: "Aufbewahrungsfristen",
  columns: { data: "Daten", days: "Tage", months: "Monate", actions: "Aktionen" },
  migrationOnly: "Nur per Migration änderbar",
  lessThanMonth: "weniger als 1 Monat",
  months: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Monat", other: "Monate" })}`,
  period: (days: number, months: string) => `${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tage" })} (${months})`,
  change: (label: string) => `Ändern<sr>: ${label}</sr>`,
  failure: "Die Aufbewahrungsfrist wurde nicht gespeichert",
  nothingChanged: "Es wurde nichts geändert. Geben Sie eine neue Frist ein.",
  saved: (label: string) => `${label} ist gespeichert`,
  now: (period: string) => `Jetzt ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  shorterWarning: "Einträge, die älter als die neue Frist sind, werden beim nächsten täglichen Aufbewahrungslauf gelöscht und können nicht wiederhergestellt werden.",
  back: "Zurück",
  save: "Frist speichern",
  periodInDays: "Frist in Tagen",
  daysHint: "Eine ganze Zahl von 1 bis 3.650 Tagen (10 Jahre).",
  reviewChange: "Änderung prüfen",
  errors: {
    reason: "Geben Sie einen Grund mit 10 bis 500 Zeichen an.",
    days: "Geben Sie eine ganze Zahl von Tagen von 1 bis 3.650 ein.",
    notEditable: "Diese Frist kann hier nicht geändert werden.",
  },
} satisfies Translation<typeof en>;

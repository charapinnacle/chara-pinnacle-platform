import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-terms";

export default {
  errors: {
    noteTooLong: (max: number) => `Schreiben Sie höchstens ${formatCount(max, "de")} Zeichen.`,
    noteCharacters: "Entfernen Sie Zeilenumbrüche und Sonderzeichen.",
    placements: (max: number) => `Geben Sie eine ganze Zahl zwischen 0 und ${formatCount(max, "de")} ein.`,
    countries: (max: number) => `Wählen Sie höchstens ${formatCount(max, "de")} ${plural("de", max, { one: "Land", other: "Länder" })}.`,
  },
  lines: {
    noGuarantee: "Keine Ersatzgarantie",
    freeReplacement: (days: number) =>
      `Kostenloser Ersatz innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })}`,
    shortestAssignment: (weeks: number) =>
      `Kürzester Einsatz: ${formatCount(weeks, "de")} ${plural("de", weeks, { one: "Woche", other: "Wochen" })}`,
    placed: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} in den letzten 12 Monaten vermittelt`,
    placedIn: (countries: string) => `Vermittelt nach: ${countries}`,
    listSeparator: ", ",
  },
} satisfies Translation<typeof en>;

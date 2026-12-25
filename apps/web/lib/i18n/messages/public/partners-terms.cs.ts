import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-terms";

export default {
  errors: {
    noteTooLong: (max: number) =>
      `Napište nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    noteCharacters: "Odstraňte zalomení řádků a speciální znaky.",
    placements: (max: number) => `Zadejte celé číslo od 0 do ${formatCount(max, "cs")}.`,
    countries: (max: number) =>
      `Vyberte nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "zemi", few: "země", many: "země", other: "zemí" })}.`,
  },
  lines: {
    noGuarantee: "Bez záruky náhrady",
    freeReplacement: (days: number) =>
      `Bezplatná náhrada do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}`,
    shortestAssignment: (weeks: number) =>
      `Nejkratší přidělení: ${formatCount(weeks, "cs")} ${plural("cs", weeks, { one: "týden", few: "týdny", many: "týdne", other: "týdnů" })}`,
    placed: (count: number) => `Pracovníci umístění za posledních 12 měsíců: ${formatCount(count, "cs")}`,
    placedIn: (countries: string) => `Země umístění: ${countries}`,
    listSeparator: ", ",
  },
} satisfies Translation<typeof en>;

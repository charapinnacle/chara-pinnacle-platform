import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-terms";

export default {
  errors: {
    noteTooLong: (max: number) => `Rašykite ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    noteCharacters: "Pašalinkite eilučių lūžius ir specialiuosius simbolius.",
    placements: (max: number) => `Įveskite sveikąjį skaičių nuo 0 iki ${formatCount(max, "lt")}.`,
    countries: (max: number) =>
      `Pasirinkite ne daugiau kaip ${formatCount(max, "lt")} ${plural("lt", max, { one: "šalį", few: "šalis", many: "šalies", other: "šalių" })}.`,
  },
  lines: {
    noGuarantee: "Be pakeitimo garantijos",
    freeReplacement: (days: number) =>
      `Nemokamas pakeitimas per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
    shortestAssignment: (weeks: number) =>
      `Trumpiausias darbo laikotarpis: ${formatCount(weeks, "lt")} ${plural("lt", weeks, { one: "savaitė", few: "savaitės", many: "savaitės", other: "savaičių" })}`,
    placed: (count: number) => `Per pastaruosius 12 mėnesių įdarbinta darbuotojų: ${formatCount(count, "lt")}`,
    placedIn: (countries: string) => `Įdarbinta šalyse: ${countries}`,
    listSeparator: ", ",
  },
} satisfies Translation<typeof en>;

import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-skills";

export default {
  levelWithoutLanguage: "Pasirinkite šio lygio kalbą.",
  levelFromList: "Pasirinkite lygį nuo A1 iki C2.",
  experienceRange: "Įveskite metų skaičių nuo 0 iki 50.",
  certificatesTooLong: (max: number) => `Sertifikatų ir testų aprašas negali būti ilgesnis nei ${formatCount(max, "lt")} simb.`,
  controlCharacters: "Pašalinkite valdymo simbolius.",
  atLeastYears: (years: number) => `patirtis nuo ${formatCount(years, "lt")} m.`,
} satisfies Translation<typeof en>;

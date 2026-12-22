import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-skills";

export default {
  levelWithoutLanguage: "Vyberte jazyk k této úrovni.",
  levelFromList: "Vyberte úroveň od A1 do C2.",
  experienceRange: "Zadejte počet let od 0 do 50.",
  certificatesTooLong: (max: number) => `Certifikáty a testy mohou mít nejvýše ${formatCount(max, "cs")} znaků.`,
  controlCharacters: "Odstraňte řídicí znaky.",
  atLeastYears: (years: number) =>
    `alespoň ${formatCount(years, "cs")} ${plural("cs", years, { one: "rok", few: "roky", many: "roku", other: "let" })} praxe`,
} satisfies Translation<typeof en>;

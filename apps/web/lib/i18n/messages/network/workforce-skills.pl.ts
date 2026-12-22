import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-skills";

export default {
  levelWithoutLanguage: "Wybierz język dla tego poziomu.",
  levelFromList: "Wybierz poziom od A1 do C2.",
  experienceRange: "Podaj liczbę lat od 0 do 50.",
  certificatesTooLong: (max: number) => `Certyfikaty i testy mogą mieć najwyżej ${formatCount(max, "pl")} znaków.`,
  controlCharacters: "Usuń znaki sterujące.",
  atLeastYears: (years: number) =>
    `co najmniej ${formatCount(years, "pl")} ${plural("pl", years, { one: "rok", few: "lata", many: "lat", other: "roku" })} doświadczenia`,
} satisfies Translation<typeof en>;

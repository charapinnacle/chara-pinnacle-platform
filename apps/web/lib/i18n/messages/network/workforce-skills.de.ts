import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-skills";

export default {
  levelWithoutLanguage: "Wählen Sie die Sprache zu diesem Niveau.",
  levelFromList: "Wählen Sie ein Niveau von A1 bis C2.",
  experienceRange: "Geben Sie eine Zahl von 0 bis 50 Jahren ein.",
  certificatesTooLong: (max: number) => `Die Zertifikate und Tests dürfen höchstens ${formatCount(max, "de")} Zeichen haben.`,
  controlCharacters: "Entfernen Sie die Steuerzeichen.",
  atLeastYears: (years: number) =>
    `mindestens ${formatCount(years, "de")} ${plural("de", years, { one: "Jahr", other: "Jahre" })} Erfahrung`,
} satisfies Translation<typeof en>;

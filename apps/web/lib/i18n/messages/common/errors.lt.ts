import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./errors";

export default {
  fault: (reference: string) => `Mūsų pusėje įvyko klaida, nieko nepakeista. Bandykite vėliau. Nuoroda: ${reference}.`,
  genericFailure: "Nepavyko įvykdyti užklausos. Bandykite dar kartą.",
  rateLimited: "Per daug bandymų. Bandykite dar kartą po kelių minučių.",
  tryAgainIn: (minutes: number) => `po ${minutes} ${plural("lt", minutes, { one: "minutės", few: "minučių", many: "minutės", other: "minučių" })}`,
  rateLimitedFor: (minutes: number) =>
    `Per daug bandymų. Bandykite dar kartą po ${minutes} ${plural("lt", minutes, { one: "minutės", few: "minučių", many: "minutės", other: "minučių" })}.`,
  suspended: "Ši paskyra sustabdyta. Priežastys nurodytos mūsų atsiųstame el. laiške.",
  enterEmail: "Įveskite el. pašto adresą.",
  invalidEmail: "Įveskite galiojantį el. pašto adresą.",
  emailTooLong: "El. pašto adresas negali būti ilgesnis nei 254 simboliai.",
} satisfies Translation<typeof en>;

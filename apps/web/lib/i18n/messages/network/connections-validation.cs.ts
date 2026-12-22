import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-validation";

export default {
  inquiryTooShort: (min: number) =>
    `Napište alespoň ${formatCount(min, "cs")} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}, aby partner věděl, co potřebujete.`,
  inquiryTooLong: (max: number) =>
    `Dotaz může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  messageTooLong: (max: number) =>
    `Zpráva může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  noControlCharacters: "Odstraňte speciální znaky.",
  selectOccupation: "Vyberte povolání ze seznamu.",
  quantityRange: (max: number) => `Zadejte počet pracovníků od 1 do ${formatCount(max, "cs")}.`,
  selectCountry: "Vyberte zemi ze seznamu.",
  enterCity: "Zadejte město nebo region.",
  cityTooLong: (max: number) =>
    `Město nebo region může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  enterStartDate: "Zadejte datum nástupu.",
  invalidDate: "Vyberte platné datum.",
  startDateInPast: "Datum nástupu nemůže být v minulosti.",
  selectVacancy: "Vyberte nabídku práce.",
} satisfies Translation<typeof en>;

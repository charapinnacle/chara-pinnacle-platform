import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-files";

export default {
  bytes: (size: string) => `${size} B`,
  kilobytes: (size: string) => `${size} KB`,
  megabytes: (size: string) => `${size} MB`,
  byteCount: (count: number) => `${count} ${plural("lt", count, { one: "baitas", few: "baitai", many: "baito", other: "baitų" })}`,
  enterTitle: "Įveskite pavadinimą.",
  titleTooLong: (max: number) => `Pavadinimas gali būti ne ilgesnis nei ${max} simbolių.`,
  titleOneLine: "Pavadinimas turi būti viena paprasto teksto eilutė.",
  validDate: "Pasirinkite tinkamą datą.",
  chooseType: "Pasirinkite tipą.",
  chooseFile: "Pasirinkite failą.",
  fileEmpty: "Failas tuščias.",
  fileTooLarge: "Failas didesnis nei 15 MB.",
  fileType: "Pasirinkite PDF, JPG arba PNG failą.",
  rateLimited: "Per trumpą laiką atidaryta per daug dokumentų. Palaukite minutę ir bandykite dar kartą.",
} satisfies Translation<typeof en>;

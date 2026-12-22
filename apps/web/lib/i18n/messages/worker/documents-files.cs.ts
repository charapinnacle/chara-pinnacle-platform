import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-files";

export default {
  bytes: (size: string) => `${size} B`,
  kilobytes: (size: string) => `${size} kB`,
  megabytes: (size: string) => `${size} MB`,
  byteCount: (count: number) => `${count} ${plural("cs", count, { one: "bajt", few: "bajty", many: "bajtu", other: "bajtů" })}`,
  enterTitle: "Zadejte název.",
  titleTooLong: (max: number) => `Název může mít nejvýše ${max} znaků.`,
  titleOneLine: "Název musí být jeden řádek prostého textu.",
  validDate: "Vyberte platné datum.",
  chooseType: "Vyberte typ.",
  chooseFile: "Vyberte soubor.",
  fileEmpty: "Soubor je prázdný.",
  fileTooLarge: "Soubor je větší než 15 MB.",
  fileType: "Vyberte soubor PDF, JPG nebo PNG.",
  rateLimited: "Za krátkou dobu bylo otevřeno příliš mnoho dokumentů. Počkejte minutu a zkuste to znovu.",
} satisfies Translation<typeof en>;

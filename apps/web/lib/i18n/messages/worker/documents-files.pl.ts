import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-files";

export default {
  bytes: (size: string) => `${size} B`,
  kilobytes: (size: string) => `${size} KB`,
  megabytes: (size: string) => `${size} MB`,
  byteCount: (count: number) => `${count} ${plural("pl", count, { one: "bajt", few: "bajty", many: "bajtów", other: "bajta" })}`,
  enterTitle: "Wpisz tytuł.",
  titleTooLong: (max: number) => `Tytuł może mieć maksymalnie ${max} znaków.`,
  titleOneLine: "Tytuł musi być jednym wierszem zwykłego tekstu.",
  validDate: "Wybierz prawidłową datę.",
  chooseType: "Wybierz typ.",
  chooseFile: "Wybierz plik.",
  fileEmpty: "Plik jest pusty.",
  fileTooLarge: "Plik jest większy niż 15 MB.",
  fileType: "Wybierz plik PDF, JPG lub PNG.",
  rateLimited: "W krótkim czasie otwarto zbyt wiele dokumentów. Odczekaj minutę i spróbuj ponownie.",
} satisfies Translation<typeof en>;

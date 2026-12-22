import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-files";

export default {
  bytes: (size: string) => `${size} B`,
  kilobytes: (size: string) => `${size} KB`,
  megabytes: (size: string) => `${size} MB`,
  byteCount: (count: number) => `${count} Byte`,
  enterTitle: "Geben Sie einen Titel ein.",
  titleTooLong: (max: number) => `Der Titel darf höchstens ${max} Zeichen lang sein.`,
  titleOneLine: "Der Titel muss aus einer Zeile reinem Text bestehen.",
  validDate: "Wählen Sie ein gültiges Datum.",
  chooseType: "Wählen Sie einen Typ.",
  chooseFile: "Wählen Sie eine Datei.",
  fileEmpty: "Die Datei ist leer.",
  fileTooLarge: "Die Datei ist größer als 15 MB.",
  fileType: "Wählen Sie eine PDF-, JPG- oder PNG-Datei.",
  rateLimited: "In kurzer Zeit wurden zu viele Dokumente geöffnet. Warten Sie eine Minute und versuchen Sie es erneut.",
} satisfies Translation<typeof en>;

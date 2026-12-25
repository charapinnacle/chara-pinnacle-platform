import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/documents-files.lt";
import ar from "#translations/worker/documents-files.ar";
import pl from "#translations/worker/documents-files.pl";
import cs from "#translations/worker/documents-files.cs";
import de from "#translations/worker/documents-files.de";

// The units of a file size and the refusals of a document's title, date, type and file: the passport's documents and every
// other form that takes a file (complaints, licences) check a file the same way.
export const en = {
  bytes: (size: string) => `${size} B`,
  kilobytes: (size: string) => `${size} KB`,
  megabytes: (size: string) => `${size} MB`,
  byteCount: (count: number) => `${count} bytes`,
  enterTitle: "Enter a title.",
  titleTooLong: (max: number) => `The title can have up to ${max} characters.`,
  titleOneLine: "The title must be one line of plain text.",
  validDate: "Choose a valid date.",
  chooseType: "Choose a type.",
  chooseFile: "Choose a file.",
  fileEmpty: "The file is empty.",
  fileTooLarge: "File is larger than 15 MB.",
  fileType: "Choose a PDF, JPG or PNG file.",
  rateLimited: "Too many documents were opened in a short time. Wait a minute and try again.",
};

export const documentFileMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./documents-files.lt"),
  ar: () => import("./documents-files.ar"),
  pl: () => import("./documents-files.pl"),
  cs: () => import("./documents-files.cs"),
  de: () => import("./documents-files.de"),
});

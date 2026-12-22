import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-licences-refusals";

export default {
  releaseOff: "Lizenzen können derzeit nicht geändert werden.",
  suspended: "Diese Organisation ist gesperrt, daher können ihre Lizenzen nicht geändert werden.",
  gone: "Diese Lizenz gibt es nicht mehr.",
  dateOutOfRange: "Wählen Sie heute oder ein späteres Datum im zulässigen Bereich.",
  numberFormatThisCountry: "Dies entspricht nicht dem üblichen Format von Lizenznummern in diesem Land",
  duplicateNumber: "Sie haben diese Nummer für dieses Land bereits hinzugefügt.",
  invalidFile: "Wählen Sie eine PDF-, JPG- oder PNG-Datei mit höchstens 15 MB.",
  notScanned: "Diese Datei kann erst heruntergeladen werden, wenn sie geprüft wurde.",
  rateLimited: "In kurzer Zeit wurden zu viele Dateien geöffnet. Warten Sie eine Minute und versuchen Sie es erneut.",
} satisfies Translation<typeof en>;

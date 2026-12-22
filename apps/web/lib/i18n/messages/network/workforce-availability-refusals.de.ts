import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-refusals";

export default {
  skillsNotSaved: "Der Eintrag ist gespeichert, seine Qualifikationen jedoch nicht. Bearbeiten Sie den Eintrag, um sie erneut hinzuzufügen.",
  releaseOff: "Die Verfügbarkeit kann derzeit nicht geändert werden.",
  suspended: "Diese Organisation ist gesperrt, daher kann ihre Verfügbarkeit nicht geändert werden.",
  gone: "Diesen Eintrag gibt es nicht mehr.",
  alreadyListed: "Sie haben diesen Beruf aus diesem Land bereits eingetragen.",
  dateOutOfRange: "Wählen Sie ein Datum im zulässigen Bereich.",
  searchUnavailable: "Die verfügbaren Arbeitskräfte können derzeit nicht durchsucht werden.",
} satisfies Translation<typeof en>;

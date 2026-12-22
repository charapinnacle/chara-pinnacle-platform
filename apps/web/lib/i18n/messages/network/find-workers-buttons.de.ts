import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-buttons";

export default {
  notRemoved: "Die Arbeitskraft wurde nicht entfernt",
  notSaved: "Die Arbeitskraft wurde nicht gespeichert",
  removeFromSaved: "Aus Gespeicherten entfernen",
  saveForRequirement: "Für diesen Bedarf speichern",
  save: "Speichern",
  removed: "Arbeitskraft aus Gespeicherten entfernt",
  saved: "Arbeitskraft gespeichert",
  documentNotOpened: "Das Dokument wurde nicht geöffnet",
  downloadStarting: "Ihr Download beginnt",
  download: "Herunterladen",
} satisfies Translation<typeof en>;

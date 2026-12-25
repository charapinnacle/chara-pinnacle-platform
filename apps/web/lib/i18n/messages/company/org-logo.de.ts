import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-logo";

export default {
  fileRule: "Ein PNG-, JPG- oder WebP-Bild bis 1 MB, am besten quadratisch.",
  chooseType: "Wählen Sie ein PNG-, JPG- oder WebP-Bild.",
  tooLarge: "Wählen Sie ein Bild bis 1 MB.",
  notSaved: "Das Logo wurde nicht gespeichert",
  uploading: "Logo wird hochgeladen…",
  notSent: "Das Bild konnte nicht gesendet werden. Versuchen Sie es erneut.",
  saved: "Logo gespeichert",
  notRemoved: "Das Logo wurde nicht entfernt",
  removed: "Logo entfernt",
  heading: "Firmenlogo",
  shownOn: "Wird auf Ihrer Unternehmensseite und in den Verzeichnissen angezeigt.",
  replace: "Logo ersetzen",
  upload: "Logo hochladen",
  remove: "Logo entfernen",
} satisfies Translation<typeof en>;

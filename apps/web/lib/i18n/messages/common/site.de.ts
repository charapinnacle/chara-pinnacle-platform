import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./site";

export default {
  description: `${BRAND_NAME} verbindet Arbeitskräfte, Arbeitgeber, Personalvermittler und Zeitarbeitsunternehmen.`,
  skipToContent: "Zum Hauptinhalt springen",
  cityNamesCredit: "Städtenamen von <link>GeoNames</link>, CC BY 4.0",
  language: "Sprache",
  somethingWentWrong: "Etwas ist schiefgelaufen",
  pageNotLoaded: "Diese Seite konnte nicht geladen werden",
  pageNotFound: "Seite nicht gefunden",
  backToHome: "Zurück zur Startseite",
  goToHome: "Zur Startseite",
  nothingChanged: "Es wurde nichts geändert. Versuchen Sie es gleich noch einmal.",
  tryAgain: "Erneut versuchen",
  checkConnection: "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
  notification: "Benachrichtigung",
  dismissNotification: "Benachrichtigung schließen",
  loading: "Wird geladen",
} satisfies Translation<typeof en>;

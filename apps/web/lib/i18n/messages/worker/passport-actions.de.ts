import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-actions";

export default {
  alreadyAdded: "Das ist bereits in Ihrem CHARA Passport.",
  checkValues: "Prüfen Sie die Werte und versuchen Sie es erneut.",
  dateRefused: "Wählen Sie heute oder ein späteres Datum, das nicht zu weit in der Zukunft liegt.",
  entryGone: "Dieser Eintrag ist nicht mehr in Ihrem CHARA Passport. Laden Sie die Seite neu.",
  limits: {
    worker_skills: "Sie haben das Limit für Fähigkeiten in Ihrem CHARA Passport erreicht.",
    worker_languages: "Sie haben das Limit für Sprachen in Ihrem CHARA Passport erreicht.",
    worker_preferred_countries: "Sie haben das Limit für bevorzugte Länder in Ihrem CHARA Passport erreicht.",
    worker_training: "Sie haben das Limit für Weiterbildungen in Ihrem CHARA Passport erreicht.",
    worker_education: "Sie haben das Limit für Bildungseinträge in Ihrem CHARA Passport erreicht.",
    worker_employment_history: "Sie haben das Limit für Einträge im beruflichen Werdegang in Ihrem CHARA Passport erreicht.",
    worker_preferred_industries: "Sie haben das Limit für bevorzugte Branchen in Ihrem CHARA Passport erreicht.",
  },
  releaseOff: "Die Arbeitskräftesuche ist derzeit nicht verfügbar.",
  wordingChanged: "Der Einwilligungstext hat sich geändert. Laden Sie die Seite neu und lesen Sie die aktuelle Fassung, bevor Sie dies einschalten.",
  notActive: "Ihre Karte kann nicht gezeigt werden, solange Ihr Konto gesperrt ist oder gelöscht wird.",
  showCardFirst: "Zeigen Sie zuerst Ihre Karte in der Arbeitskräftesuche.",
} satisfies Translation<typeof en>;

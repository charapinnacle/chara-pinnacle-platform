import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-completeness";

export default {
  complete: "vollständig",
  meter: "Vollständigkeit des CHARA Passport",
  next: "Als Nächstes:",
  profileComplete: "Profil vollständig",
  nudgeLabel: "Vervollständigen Sie Ihren CHARA Passport",
  nudge: "Ein vollständiger CHARA Passport gibt Arbeitgebern mehr, womit sie arbeiten können.",
  done: "erledigt",
  notDone: "nicht erledigt",
  howCalculated: "Wie wird das berechnet?",
  explanation: "Die Punktzahl ist die Summe der Punkte aller erledigten Angaben, von 100 möglichen. Nichts anderes zählt.",
  points: (label: string, weight: number) => `${label}: ${weight} ${plural("de", weight, { one: "Punkt", other: "Punkte" })}`,
  items: {
    names: { label: "Name und Land", rule: "Ihr Vorname, Nachname und Land" },
    occupation: { label: "Beruf", rule: "Ein Beruf aus der ISCO-08-Liste" },
    skills: { label: "Fähigkeiten", rule: "Mindestens 3 Fähigkeiten" },
    cv: { label: "Lebenslauf", rule: "Ein Lebenslauf, der die Dateiprüfung bestanden hat" },
    languages: { label: "Sprachen", rule: "Mindestens 1 Sprache" },
    experience: { label: "Jahre Berufserfahrung", rule: "Beliebige Anzahl Jahre, auch 0" },
    availability: { label: "Verfügbarkeit", rule: "Jede Auswahl, auch „Nicht verfügbar“" },
    authorization: { label: "Arbeitserlaubnis", rule: "Mindestens ein Land mit noch gültiger Arbeitserlaubnis" },
    headline: { label: "Kurzbeschreibung", rule: "Eine nicht leere Kurzbeschreibung" },
    training: { label: "Weiterbildung", rule: "Mindestens 1 Weiterbildung" },
    employmentHistory: { label: "Beruflicher Werdegang", rule: "Mindestens 1 Eintrag im beruflichen Werdegang" },
  },
} satisfies Translation<typeof en>;

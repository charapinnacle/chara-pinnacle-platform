import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-page";

export default {
  title: "CHARA Passport",
  description: "Ihr Profil, wie Arbeitgeber es sehen, sobald Sie es teilen. Jeder Teil wird einzeln gespeichert.",
  yourName: "Ihr Name",
  addHeadline: "Fügen Sie unten eine Kurzbeschreibung und Ihr Land hinzu.",
  profileSections: "Profilbereiche",
  groups: {
    aboutYou: "Über Sie",
    experience: "Erfahrung",
    lookingFor: "Was Sie suchen",
    visibility: "Sichtbarkeit und Dokumente",
  },
  links: {
    basics: "Ihre Angaben",
    occupation: "Beruf",
    skills: "Fähigkeiten",
    languages: "Sprachen",
    experience: "Erfahrung und Verfügbarkeit",
    education: "Bildungsweg",
    training: "Weiterbildung",
    employmentHistory: "Beruflicher Werdegang",
    countries: "Länder",
    industries: "Branchen",
    employmentTypes: "Beschäftigungsarten",
    authorizations: "Arbeitserlaubnis",
    findWorkers: "Arbeitskräftesuche",
    documents: "Dokumente",
    accessLog: "Zugriffsprotokoll",
  },
  sections: {
    completeness: "Vollständigkeit",
    preferredCountries: "Bevorzugte Länder",
    preferredIndustries: "Bevorzugte Branchen",
    preferredEmploymentTypes: "Bevorzugte Beschäftigungsarten",
    documents: "Dokumente verwalten",
  },
  descriptions: {
    education: "Schulen, Hochschulen und Universitäten.",
    training: "Kurse und Abschlüsse, die Sie abgeschlossen haben.",
    employmentHistory: "Ihre bisherigen Stellen, nach Monaten.",
    authorizations: "Die Länder, in denen Sie arbeiten dürfen. Geben Sie nur das Land und gegebenenfalls das Ablaufdatum an.",
    findWorkers:
      "Arbeitgeber und Personalvermittler suchen in der Arbeitskräftesuche nach Arbeitskräften. Sie sehen Ihre Karte nur, wenn Sie sie einschalten, und nie Ihren Namen.",
    documents: "Nur Sie können Ihre Dokumente sehen: Sie werden privat gespeichert, und Sie können sie hier herunterladen, umbenennen oder löschen.",
    accessLog:
      "Jedes Mal, wenn eine Organisation eines Ihrer Dokumente öffnet, wird dies hier mit Datum und Uhrzeit erfasst. Wenn Sie einen Eintrag nicht kennen, melden Sie ihn.",
  },
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-basics";

export default {
  firstName: "Vorname",
  lastName: "Nachname",
  headline: "Kurzbeschreibung",
  headlineHint:
    "Eine Zeile über Ihre Arbeit, zum Beispiel „Schweißer mit 6 Jahren Erfahrung“. Geben Sie keine Ausweisnummern, kein Geburtsdatum, keine Religion, Gesundheitsdaten oder andere sensible Angaben ein.",
  currentCountry: "Aktuelles Land",
  city: "Stadt (optional)",
  cityHint: "Arbeitgeber sehen sie nur in einer Bewerbung, die Sie ihnen senden.",
  typeCity: "Stadt eingeben",
  noSuggestion: "Kein Vorschlag",
  save: "Angaben speichern",
  failed: "Ihre Angaben konnten nicht gespeichert werden",
  saved: "Ihre Angaben wurden gespeichert",
  createFailed: "Ihr CHARA Passport konnte nicht erstellt werden",
  created: "Ihr CHARA Passport wurde erstellt",
  creating: "Ihr CHARA Passport wird erstellt...",
  create: "CHARA Passport erstellen",
} satisfies Translation<typeof en>;

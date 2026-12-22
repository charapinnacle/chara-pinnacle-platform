import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers-search";

export default {
  filterEmployers: "Arbeitgeber filtern",
  destination: "Zielland",
  anyDestination: "Jedes Zielland",
  noCountry: "Kein passendes Land",
  industry: "Branche",
  anyIndustry: "Jede Branche",
  occupation: "Beruf",
  anyOccupation: "Jeder Beruf",
  noOccupation: "Kein passender Beruf",
  minWorkers: "Benötigte Arbeitskräfte, mindestens",
  availableOnProfessional: "Verfügbar in Professional.",
  seePlans: "Tarife ansehen",
  searching: "Suche läuft...",
  showEmployers: "Arbeitgeber anzeigen",
  saveSearch: "Suche speichern",
  notSaved: "Die Suche wurde nicht gespeichert",
  saved: "Suche gespeichert",
  notDeleted: "Die gespeicherte Suche wurde nicht gelöscht",
  deleteLabel: (label: string) => `Gespeicherte Suche löschen: ${label}`,
  deleted: "Gespeicherte Suche gelöscht",
  delete: "Löschen",
  errors: {
    destination: "Wählen Sie ein Zielland aus der Liste.",
    industry: "Wählen Sie eine Branche aus der Liste.",
    occupation: "Wählen Sie einen Beruf aus der Liste.",
    workers: "Geben Sie eine Anzahl Arbeitskräfte von 1 bis 100.000 ein.",
    cursor: "Der Seitenlink ist ungültig, daher wird die erste Seite angezeigt.",
  },
} satisfies Translation<typeof en>;

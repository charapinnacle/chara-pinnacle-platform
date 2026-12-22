import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-public";

export default {
  title: "Arbeitskräfte finden",
  lead: "Arbeitgeber, Personalvermittler und Zeitarbeitsunternehmen mit einem kostenpflichtigen Tarif suchen Arbeitskräfte, die gefunden werden möchten: nach Beruf, Wohnsitzland, gewünschten Arbeitsländern, Sprachen, Erfahrung und Verfügbarkeit.",
  searchHeading: "Arbeitskräfte suchen",
  findWorkersFor: (name: string) => `Arbeitskräfte für <name>${name}</name> finden`,
  workerNote: "Die Arbeitskräftesuche ist für Unternehmen. Sie entscheiden, ob Unternehmen Sie finden können.",
  inPassport: "Arbeitskräftesuche in Ihrem Pass",
  otherNote: "Die Arbeitskräftesuche ist für Mitglieder von Arbeitgebern, Personalvermittlern und Zeitarbeitsunternehmen.",
  visitorNote: "Melden Sie sich mit Ihrem Unternehmenskonto an, um Arbeitskräfte zu suchen, oder sehen Sie sich die Tarife mit Arbeitskräftesuche an.",
  seePlans: "Tarife ansehen",
  cardHeading: "Was eine Karte zeigt",
  cardShows:
    "Jede Arbeitskraft erscheint als Karte: Beruf, Überschrift, Fähigkeiten, Jahre an Berufserfahrung, Sprachen, Verfügbarkeit, Wohnsitzland, bevorzugte Länder und Länder mit Arbeitserlaubnis sowie, nur wenn die Arbeitskraft es erlaubt, Weiterbildung, beruflicher Werdegang und bevorzugte Branchen.",
  cardNever:
    "Eine Karte zeigt nie Namen, Foto, E-Mail-Adresse, Telefonnummer oder Dokumente der Arbeitskraft und auch nicht die Namen früherer Arbeitgeber. Eine Arbeitskraft kann jederzeit aufhören, gefunden zu werden.",
  fairHeading: "Faire Suche",
  fairFilters:
    "Filter verwenden nie sensible Merkmale wie Geschlecht, Alter, Staatsangehörigkeit oder Religion. Die Zahl der Suchen ist begrenzt, und Karten können nicht exportiert werden.",
  fairRules:
    "Wenn die Regeln des Landes einer Arbeitskraft keine Direkteinstellung für Ihr Zielland erlauben oder einen lizenzierten Partner verlangen, sagt die Karte das und verweist auf Personalvermittler.",
} satisfies Translation<typeof en>;

import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-ranking";

export default {
  jobOrders: {
    details:
      "Jedes gelistete Unternehmen sieht jeden Personalauftrag in derselben Reihenfolge. Den vollständigen Auftrag sieht es, wenn es eines der Zielländer des Auftrags bedient, einen seiner Berufe nennt und sein Tarif Personalaufträge enthält; andernfalls sieht es nur den Titel, das Zielland und die Zahl der Arbeitskräfte sowie, was ihm fehlt. Das bestimmt, wie viel ein Unternehmen sieht, nie die Reihenfolge.",
    payment: "Kein Arbeitgeber kann bezahlen, um einen Personalauftrag höher zu platzieren, und der Tarif des suchenden Unternehmens ändert die Reihenfolge nie.",
  },
  findEmployers: {
    order:
      "Die neueste Aktivität jedes Ergebnisses kommt zuerst: bei einem Arbeitgeber die neueste Veröffentlichung eines Personalauftrags oder einer Stelle auf seiner öffentlichen Seite; bei einem für sich aufgeführten Personalauftrag dessen Veröffentlichung.",
    payment: "Kein Arbeitgeber kann bezahlen, um weiter oben zu erscheinen, und der Tarif des suchenden Unternehmens bestimmt nur, welche Filter es nutzen kann, nie die Reihenfolge.",
  },
  findWorkers: {
    score:
      "Der Übereinstimmungswert: ein Punkt für jedes Feld, in dem Ihr Suchbegriff vorkommt (Beruf, Überschrift, Fähigkeiten), und ein Punkt für jede von Ihnen gewählte Fähigkeit, die die Arbeitskraft angibt. Ohne Suchbegriff oder Fähigkeiten erhalten alle Arbeitskräfte denselben Wert.",
    updated: "Der Zeitpunkt, zu dem die Arbeitskraft zuletzt ein Feld geändert hat, das ihre Karte zeigt, die neuesten zuerst.",
    never:
      "Kein Merkmal wie Geschlecht, Alter, Staatsangehörigkeit, Religion oder Gesundheit ist ein Filter oder zählt für die Reihenfolge. Ob Ihre Organisation zahlt und ihr Tarif bestimmen nur, welche Filter sie nutzen kann, nie die Reihenfolge; Arbeitskräfte zahlen nie.",
  },
} satisfies Translation<typeof en>;

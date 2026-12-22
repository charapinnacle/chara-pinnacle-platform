import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./direct-hiring-rules";

export default {
  title: "Regeln zur Direkteinstellung",
  intro:
    "Je Herkunftsland und optional je Zielland legen die Regeln fest, ob Arbeitgeber Arbeitskräfte direkt einstellen dürfen, einen lizenzierten Partner benötigen oder nicht direkt einstellen dürfen. Das Herkunftsland ist das Land, in dem die Arbeitskraft derzeit lebt. Ein Land ohne Regel erlaubt die Direkteinstellung mit dem allgemeinen Hinweis aus den Plattformeinstellungen. Legen Sie Regeln erst nach rechtlicher Prüfung fest; Partnerkanäle bleiben unabhängig von der Regel verfügbar.",
  rules: {
    allowed: "Direkteinstellung erlaubt",
    licensed_partner_required: "Lizenzierter Partner erforderlich",
    blocked: "Direkteinstellung gesperrt",
  },
  allDestinations: "Alle Zielländer",
  list: {
    title: "Regeln",
    description:
      "Eine Regel je Herkunftsland und Ziel. Eine Regel für ein einzelnes Zielland geht der Regel für alle Zielländer desselben Herkunftslands vor.",
    empty: "Noch keine Regeln, Direkteinstellung ist mit dem allgemeinen Hinweis erlaubt",
    columns: ["Länder", "Regel", "Hinweis", "Rechtsgutachten", "Letzte Änderung", "Aktionen"],
    toDestination: (destination: string) => `Ziel: ${destination}`,
    changedToday: "Zuletzt heute geändert",
    changedDaysAgo: (days: number) => `Zuletzt vor ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} geändert`,
    by: (name: string) => ` von ${name}`,
    reviewDue: "Prüfung fällig",
  },
  dialog: {
    failure: "Die Regel wurde nicht gespeichert",
    edit: (pair: string) => `Bearbeiten<sr>: Regel für ${pair}</sr>`,
    editTitle: (pair: string) => `Regel für ${pair} bearbeiten`,
    add: "Regel hinzufügen",
    addTitle: "Eine Regel hinzufügen",
    intro:
      "Legen Sie eine Regel erst nach rechtlicher Prüfung fest. Der Hinweis wird Arbeitgebern und Arbeitskräften angezeigt; die Referenz des Rechtsgutachtens sehen nur Administratoren. Dies ist für niemanden eine Rechtsberatung.",
    sourceCountry: "Herkunftsland",
    destination: "Ziel",
    destinationCountry: "Zielland",
    sourceHint: "Das Land, in dem die Arbeitskraft derzeit lebt, nie eine Staatsangehörigkeit.",
    chooseCountry: "Land auswählen",
    noCountry: "Kein passendes Land",
    destinationHint: "Belassen Sie „Alle Zielländer“ für eine Regel, die für jedes Arbeitsland gilt.",
    rule: "Regel",
    chooseRule: "Regel auswählen",
    notice: "Hinweis",
    noticeHint: (min: number, max: number) => `Wird angezeigt, wo die Regel gilt. ${min} bis ${formatCount(max, "de")} Zeichen, ein Absatz.`,
    reference: "Referenz des Rechtsgutachtens",
    referenceHint: (max: number) => `Pflichtfeld. Das Gutachten, auf dem diese Regel beruht, 1 bis ${max} Zeichen.`,
    save: "Regel speichern",
    saved: "Die Regel ist gespeichert",
  },
  remove: {
    button: (pair: string) => `Löschen<sr>: Regel für ${pair}</sr>`,
    title: (pair: string) => `Regel für ${pair} löschen`,
    failure: "Die Regel wurde nicht gelöscht",
    done: "Die Regel ist gelöscht",
    submit: "Regel löschen",
    consequencePair: (source: string, destination: string) =>
      `Herkunftsland: ${source}. Zielland: ${destination}. Nach dem Löschen gilt die Regel des Herkunftslands für alle Zielländer oder, falls es keine gibt, die Standardregel: Direkteinstellung erlaubt mit dem allgemeinen Hinweis.`,
    consequenceSource: (source: string) =>
      `Herkunftsland: ${source}. Es gilt wieder die Standardregel: Direkteinstellung erlaubt mit dem allgemeinen Hinweis, außer für Zielländer, für die eine eigene Regel bestehen bleibt.`,
  },
  history: {
    title: "Änderungen",
    description: "Die letzten 50 Änderungen, neueste zuerst, mit Administrator und Grund.",
    empty: "Keine Änderungen erfasst",
    caption: "Änderungen der Regeln zur Direkteinstellung, neueste zuerst",
    columns: ["Zeit", "Administrator", "Änderung", "Grund"],
    formerAdministrator: "Ehemaliger Administrator",
    noneRecorded: "Nicht erfasst",
    pair: (source: string, destination: string) => `${source} → ${destination}`,
    allDestinations: "alle Zielländer",
    added: (pair: string, rule: string) => `Hinzugefügt ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `Gelöscht ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `Geändert ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `Regel ${from} → ${to}`,
    noticeChange: "Hinweis",
    opinionChange: (from: string, to: string) => `Rechtsgutachten ${from} → ${to}`,
    separator: "; ",
    changedARule: "Eine Regel wurde geändert",
  },
} satisfies Translation<typeof en>;

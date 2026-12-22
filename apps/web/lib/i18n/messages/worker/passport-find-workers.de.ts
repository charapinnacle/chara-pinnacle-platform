import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-find-workers";

export default {
  willSee: "Unternehmen sehen",
  neverSee: "Unternehmen sehen nie",
  preview: "Vorschau Ihrer Karte",
  visibilityFailed: "Ihre Karte in der Arbeitskräftesuche wurde nicht geändert",
  sectionsFailed: "Die Bereiche Ihrer Karte wurden nicht geändert",
  fullProfileFailed: "Die Einstellung für Ihr vollständiges Profil wurde nicht geändert",
  sections: {
    training: { label: "Weiterbildung", description: "Kurse und Abschlüsse mit Anbieter und Jahr." },
    employmentHistory: { label: "Beruflicher Werdegang", description: "Positionen, Länder und Monate; nie der Name des Arbeitgebers." },
    industries: { label: "Bevorzugte Branchen", description: "Mit Ihren bevorzugten Beschäftigungsarten." },
  },
  turnedOn: "Ihre Karte ist in der Arbeitskräftesuche sichtbar",
  staysOn: "Ihre Karte bleibt in der Arbeitskräftesuche sichtbar",
  turnOffAnyTime: "Sie können sie jederzeit ausschalten.",
  turnedOff: "Ihre Karte ist in der Arbeitskräftesuche ausgeblendet",
  turnedOffDescription: "Unternehmen finden Sie nicht mehr. Ihre Unterhaltungen bleiben erhalten.",
  fullOn: "Unternehmen können jetzt Ihr vollständiges Profil öffnen",
  fullOnDescription: "Jedes Unternehmen, das es öffnet, erscheint in Ihrem Zugriffsprotokoll.",
  fullOff: "Ihr vollständiges Profil ist wieder ausgeblendet",
  fullOffDescription: "Unternehmen sehen Ihre Karte ohne Ihren Namen.",
  sectionsSaved: "Die Bereiche Ihrer Karte wurden gespeichert",
  showCard: "Meine Karte in der Arbeitskräftesuche zeigen",
  notVisible: "Nicht sichtbar: Unternehmen können Sie nicht finden",
  hiddenByAccount: "Ausgeblendet, solange Ihr Konto gesperrt ist oder gelöscht wird",
  visibleSince: (date: string) => `Sichtbar seit ${date}`,
  visibleSinceToday: "Sichtbar seit heute",
  unavailable: "Die Arbeitskräftesuche kann derzeit nicht eingeschaltet werden.",
  confirmBy: (date: string) =>
    `Bitte bestätigen Sie bis ${date}, dass Ihre Karte in der Arbeitskräftesuche bleiben soll. Ohne Antwort wird sie an diesem Tag ausgeblendet.`,
  keepVisible: "Meine Karte sichtbar lassen",
  alsoShow: "Auch auf meiner Karte zeigen",
  fullLabel: "Mein vollständiges Profil für Unternehmen sichtbar machen",
  fullOnState:
    "An: Unternehmen mit einem kostenpflichtigen Tarif können Ihren Namen, Ihre Stadt, Ihre Erfahrung und Ihre Dokumente öffnen. Jeder Zugriff steht in Ihrem Zugriffsprotokoll.",
  fullOffState: "Aus: Unternehmen sehen Ihre Karte ohne Ihren Namen und ohne Dokumente.",
  fullDialogTitle: "Ihr vollständiges Profil sichtbar machen?",
  fullDialogWho:
    "Arbeitgeber, Personalvermittler und Zeitarbeitsunternehmen mit einem kostenpflichtigen Tarif können über Ihre Karte Ihr vollständiges Profil öffnen: Ihren Namen, Ihre Stadt, Kurzbeschreibung, Beruf, Erfahrung, Fähigkeiten, Sprachen, Ihren beruflichen Werdegang mit den Namen der Arbeitgeber, Weiterbildungen, Arbeitserlaubnisse sowie den hochgeladenen Lebenslauf und Ihre Zertifikate.",
  fullDialogLog:
    "Jedes Unternehmen, das es öffnet oder ein Dokument herunterlädt, erscheint in Ihrem Zugriffsprotokoll. Sie können dies jederzeit ausschalten, und es wird ausgeschaltet, wenn Sie Ihre Karte ausblenden.",
  makeVisible: "Sichtbar machen",
  showDialogTitle: "Ihre Karte in der Arbeitskräftesuche zeigen?",
  showDialogBody:
    "Arbeitgeber und Personalvermittler sehen Ihre Karte ohne Ihren Namen, Ihr Foto, Ihre Kontaktdaten oder Dokumente. Sie können sie jederzeit ausschalten, und wir fragen Sie einmal im Jahr, ob sie bleiben soll.",
  consentWording: "Wortlaut der Einwilligung",
  documentVersion: (title: string, version: number) => `${title}, Version ${version}`,
  draft: "Entwurf",
  confirm: "Bestätigen",
} satisfies Translation<typeof en>;

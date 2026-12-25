import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./data-export";

export default {
  title: "Meine Daten herunterladen",
  sectionTitle: "Eine Kopie Ihrer Daten",
  sectionDescription:
    "Eine Datei mit den Daten, die wir über Sie speichern: Ihr Konto, Profil, Dokumente, Bewerbungen, Einwilligungen, Benachrichtigungen und Aktivitäten, in einem maschinenlesbaren Format (JSON).",
  readyAnnouncement: "Ihre Daten stehen zum Download bereit.",
  couldNotRequest: "Ihre Daten konnten nicht angefordert werden",
  takingAWhile: "Die Vorbereitung Ihrer Daten dauert etwas länger. Wir senden Ihnen eine E-Mail, sobald sie bereit sind.",
  nextRequest: (date: string) => `Einen neuen Export können Sie ab ${date} anfordern.`,
  confirmTitle: "Eine Kopie Ihrer Daten vorbereiten?",
  confirmBody:
    "Wir fassen Ihre Daten in einer Datei zusammen. Das kann einige Minuten dauern. Wir senden Ihnen eine E-Mail, sobald sie bereit ist, und Sie können sie dann einige Tage lang hier herunterladen.",
  cancel: "Abbrechen",
  preparingToast: "Wir bereiten Ihre Daten vor",
  prepare: "Meine Daten vorbereiten",
  yourExports: "Ihre Exporte",
  noExports: "Noch keine Exporte",
  noExportsDescription: "Eine angeforderte Kopie erscheint hier, sobald sie bereit ist.",
  couldNotDownload: "Ihre Daten konnten nicht heruntergeladen werden",
  requestedOn: (date: string) => `Angefordert am ${date}`,
  availableUntil: (date: string) => `Verfügbar bis ${date}`,
  failed: "Beim Vorbereiten dieser Kopie ist etwas schiefgelaufen. Fordern Sie eine neue an.",
  willEmail: "Wir senden Ihnen eine E-Mail, sobald sie bereit ist.",
  downloadStarting: "Der Download startet",
  download: "Herunterladen",
  exportOf: (date: string) => `(Export vom ${date})`,
  states: { preparing: "Wird vorbereitet", ready: "Bereit zum Download", expired: "Abgelaufen", failed: "Konnte nicht vorbereitet werden" },
  pending: "Ein Export wird bereits vorbereitet. Wir senden Ihnen eine E-Mail, sobald er bereit ist.",
  recent: "Sie haben kürzlich einen Export angefordert. Versuchen Sie es später erneut.",
  notIncluded: (count: number) =>
    plural("de", count, {
      one: `${count} Dokument wurde nicht aufgenommen (siehe README.txt)`,
      other: `${count} Dokumente wurden nicht aufgenommen (siehe README.txt)`,
    }),
  unavailable: "Datenexporte sind derzeit nicht verfügbar.",
  noLongerAvailable: "Dieser Export ist nicht mehr verfügbar. Fordern Sie einen neuen an.",
  tooManyFiles: "In kurzer Zeit wurden zu viele Dateien geöffnet. Warten Sie eine Minute und versuchen Sie es erneut.",
} satisfies Translation<typeof en>;

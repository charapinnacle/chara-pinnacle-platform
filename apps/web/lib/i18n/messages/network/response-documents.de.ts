import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-documents";

export default {
  scan: { pending: "Wird geprüft", skipped: "Bereit", clean: "Bereit", rejected: "Abgelehnt: keine gültige PDF-Datei" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "Die Datei konnte nicht gesendet werden.",
  sendTimeout: (fileName: string) => `${fileName}: Das Senden hat zu lange gedauert und wurde abgebrochen. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.`,
  sendFailed: (fileName: string) => `${fileName}: Die Datei konnte nicht gesendet werden. Versuchen Sie es erneut.`,
  sentChecking: (fileName: string) => `${fileName} wurde gesendet und wird geprüft.`,
  removed: (fileName: string) => `${fileName} wurde entfernt.`,
  notRemoved: "Das Dokument wurde nicht entfernt",
  notRemovedTryAgain: "Das Dokument wurde nicht entfernt. Versuchen Sie es erneut.",
  legend: "Unterlagen (optional)",
  description: (limit: string) => `${limit}: PDF-Dateien mit jeweils bis zu 15 MB. Nur die Mitglieder des Arbeitgebers und Ihr Unternehmen können sie öffnen.`,
  attached: "Angehängte Dokumente",
  remove: "Entfernen",
  sending: (fileName: string) => `${fileName} wird gesendet`,
  addFiles: "PDF-Dateien hinzufügen",
  stillChecking: "Eine Datei wird noch geprüft. Wenn das so bleibt, entfernen Sie sie und fügen Sie die Datei erneut hinzu.",
  checkAgain: "Erneut prüfen",
  notOpened: "Das Dokument konnte nicht geöffnet werden",
  notOpenedTryAgain: "Das Dokument konnte nicht geöffnet werden. Versuchen Sie es erneut.",
  none: "Keine Unterlagen.",
  list: "Unterlagen",
  open: "Öffnen",
} satisfies Translation<typeof en>;
